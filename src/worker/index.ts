import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { Env, WhatsAppWebhookPayload } from './types';
import { CLIBO_SYSTEM_PROMPT } from './prompt';
import {
  sendCompanyWhatsApp,
  sendCompanyVoiceNote,
  checkRateLimit,
  downloadMetaMedia,
  processVoiceNoteWithGemini,
  processIncomingTextMessageWithGemini,
} from './tools/whatsapp';
import { sendCompanyEmail } from './tools/email';
import { createMcpServer } from './mcp/server';

const app = new Hono<{ Bindings: Env }>();

// Enable CORS for all API and MCP endpoints
app.use('/api/*', cors());
app.use('/mcp', cors());
app.use('/mcp/*', cors());

/**
 * GET /api/health
 * Returns Cloudflare Worker Edge Colo location, tenant configuration, and health metadata
 */
app.get('/api/health', (c) => {
  const colo = (c.req.raw as any).cf?.colo || 'CPT/JNB-EDGE';
  const country = (c.req.raw as any).cf?.country || 'ZA';

  return c.json({
    status: 'ok',
    version: '3.0.0',
    app: 'ClayBytes v3 — Clibo AI Monorepo',
    edge: {
      colo,
      country,
      region: 'Western Cape / South Africa Edge Node',
    },
    tenant: {
      id: c.env.TENANT_ID || 'claybytes-ceres',
      name: 'ClayBytes Ceres HQ (Tenant #1)',
      location: c.env.CLIBO_LOCATION || 'Ceres, Witzenberg, Western Cape',
      avatarName: c.env.CLIBO_NAME || 'Clibo',
    },
    bindings: {
      hasLiveKitKeys: Boolean(c.env.LIVEKIT_API_KEY && c.env.LIVEKIT_API_SECRET),
      hasWhatsAppToken: Boolean(c.env.WHATSAPP_ACCESS_TOKEN),
      hasWhatsAppPhoneId: Boolean(c.env.WHATSAPP_PHONE_NUMBER_ID),
      liveKitUrl: c.env.LIVEKIT_URL || 'wss://claybytes-tqiccwic.livekit.cloud',
    },
    timestamp: new Date().toISOString(),
  });
});

function base64UrlEncode(data: Uint8Array | string): string {
  let base64 = '';
  if (typeof data === 'string') {
    const bytes = new TextEncoder().encode(data);
    for (let i = 0; i < bytes.byteLength; i++) {
      base64 += String.fromCharCode(bytes[i]);
    }
    base64 = btoa(base64);
  } else {
    for (let i = 0; i < data.byteLength; i++) {
      base64 += String.fromCharCode(data[i]);
    }
    base64 = btoa(base64);
  }
  return base64.replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

/**
 * Helper to generate a LiveKit AccessToken and dispatch clibo-ceres-agent into a fresh room
 */
async function generateLiveKitToken(env: Env, requestedRoom?: string) {
  const roomName =
    requestedRoom && requestedRoom !== 'ceres-clibo-room'
      ? requestedRoom
      : `clibo-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;

  const participantIdentity = `user_${Date.now()}_${Math.random().toString(36).substring(7)}`;
  const livekitUrl =
    env.LIVEKIT_URL ||
    (typeof process !== 'undefined' ? process.env?.LIVEKIT_URL : undefined) ||
    'wss://claybytes-tqiccwic.livekit.cloud';
  const apiHttpUrl = livekitUrl.replace(/^wss:\/\//, 'https://');

  const apiKey =
    env.LIVEKIT_API_KEY ||
    (typeof process !== 'undefined' ? process.env?.LIVEKIT_API_KEY : undefined);
  const apiSecret =
    env.LIVEKIT_API_SECRET ||
    (typeof process !== 'undefined' ? process.env?.LIVEKIT_API_SECRET : undefined);

  if (!apiKey || !apiSecret) {
    throw new Error('Missing LIVEKIT_API_KEY or LIVEKIT_API_SECRET');
  }

  const now = Math.floor(Date.now() / 1000);
  const header = { alg: 'HS256', typ: 'JWT' };

  const signJwt = async (payloadObj: Record<string, unknown>) => {
    const signingInput = `${base64UrlEncode(JSON.stringify(header))}.${base64UrlEncode(JSON.stringify(payloadObj))}`;
    const encoder = new TextEncoder();
    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      encoder.encode(apiSecret),
      { name: 'HMAC', hash: { name: 'SHA-256' } },
      false,
      ['sign']
    );
    const sig = await crypto.subtle.sign('HMAC', cryptoKey, encoder.encode(signingInput));
    return `${signingInput}.${base64UrlEncode(new Uint8Array(sig))}`;
  };

  try {
    // 1. Participant token
    const token = await signJwt({
      iss: apiKey,
      sub: participantIdentity,
      nbf: now,
      exp: now + 15 * 60,
      name: 'Witzenberg Visitor',
      video: {
        room: roomName,
        roomJoin: true,
        canPublish: true,
        canSubscribe: true,
        canPublishData: true,
      },
    });

    // 2. Admin token to explicitly dispatch clibo-ceres-agent into the room
    const adminToken = await signJwt({
      iss: apiKey,
      sub: apiKey,
      nbf: now,
      exp: now + 60,
      video: {
        roomAdmin: true,
        room: roomName,
      },
    });

    const dispatchRes = await fetch(
      `${apiHttpUrl}/twirp/livekit.AgentDispatchService/CreateDispatch`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${adminToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          agent_name: 'clibo-ceres-agent',
          room: roomName,
        }),
      }
    );

    if (!dispatchRes.ok) {
      const errText = await dispatchRes.text();
      console.error('[LiveKit Dispatch Error]', dispatchRes.status, errText);
    } else {
      console.log('[LiveKit Dispatch OK] clibo-ceres-agent ->', roomName);
    }

    return {
      participantIdentity,
      livekitUrl,
      token,
      roomName,
    };
  } catch (err: any) {
    console.error('[LiveKit Token] Error:', err);
    throw new Error(`Failed to generate LiveKit token: ${err.message || String(err)}`);
  }
}

/**
 * GET/POST /api/connection-details
 * Standard endpoint for LiveKit TokenSource component
 */
app.on(['GET', 'POST'], '/api/connection-details', async (c) => {
  try {
    const body = c.req.method === 'POST' ? await c.req.json().catch(() => ({})) : {};
    const requestedRoom = c.req.query('roomName') || body.room_name || body.roomName;

    const { livekitUrl, token, roomName } = await generateLiveKitToken(c.env, requestedRoom);

    return c.json(
      {
        server_url: livekitUrl,
        participant_token: token,
        serverUrl: livekitUrl,
        roomName,
        participantName: 'Witzenberg Visitor',
        participantToken: token,
        token,
        accessToken: token,
      },
      201
    );
  } catch (err: any) {
    console.error('Error in /api/connection-details:', err);
    return c.json({ success: false, error: err.message || String(err) }, 500);
  }
});

/**
 * POST /api/token
 * Mints LiveKit AccessToken and returns { serverUrl, token, participantToken } for @livekit/components-react useSession
 */
app.post('/api/token', async (c) => {
  try {
    const body = await c.req.json().catch(() => ({}));
    const { language = 'en', recipientPhone, roomName: requestedRoom } = body;

    const colo = (c.req.raw as any).cf?.colo || 'CPT-EDGE';
    const { participantIdentity, livekitUrl, token, roomName } = await generateLiveKitToken(
      c.env,
      requestedRoom
    );

    return c.json({
      success: true,
      sessionId: participantIdentity,
      roomName,
      serverUrl: livekitUrl,
      url: livekitUrl,
      token,
      accessToken: token,
      participantToken: token,
      webrtc: {
        edgeColo: colo,
        signalStatus: 'READY',
      },
      avatar: {
        name: c.env.CLIBO_NAME || 'Clibo',
        role: 'Agri & SME AI Specialist (Ex-ABB Engineering)',
        location: 'Ceres, Witzenberg Valley',
        language,
        systemPrompt: CLIBO_SYSTEM_PROMPT,
      },
      rateLimits: recipientPhone ? checkRateLimit(recipientPhone) : null,
      timestamp: new Date().toISOString(),
    });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

/**
 * POST /api/rtc-session
 * Mints LiveKit AccessToken for the React frontend client to join the Clibo room
 */
app.post('/api/rtc-session', async (c) => {
  try {
    const body = await c.req.json().catch(() => ({}));
    const { language = 'en', recipientPhone, roomName: requestedRoom } = body;

    const colo = (c.req.raw as any).cf?.colo || 'CPT-EDGE';
    const { participantIdentity, livekitUrl, token, roomName } = await generateLiveKitToken(
      c.env,
      requestedRoom
    );

    return c.json({
      success: true,
      sessionId: participantIdentity,
      roomName,
      serverUrl: livekitUrl,
      token,
      webrtc: {
        edgeColo: colo,
        signalStatus: 'READY',
      },
      avatar: {
        name: c.env.CLIBO_NAME || 'Clibo',
        role: 'Agri & SME AI Specialist (Ex-ABB Engineering)',
        location: 'Ceres, Witzenberg Valley',
        language,
        systemPrompt: CLIBO_SYSTEM_PROMPT,
      },
      rateLimits: recipientPhone ? checkRateLimit(recipientPhone) : null,
      timestamp: new Date().toISOString(),
    });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

/**
 * POST /api/webhook/tool-call
 * Real-time tool execution endpoint invoked by LiveKit Cloud agent mid-conversation
 */
app.post('/api/webhook/tool-call', async (c) => {
  try {
    const rawPayload = (await c.req.json().catch(() => ({}))) as any;

    const tool = rawPayload.tool || (rawPayload.toEmail ? 'send_solution_email' : undefined);
    const args = rawPayload.args || rawPayload;
    const callId = rawPayload.callId || `call_${Date.now()}`;

    console.log(`[Webhook Tool Call] ${tool}`, args);

    let result: any;
    if (tool === 'send_solution_email' || tool === 'send_company_email') {
      result = await sendCompanyEmail(
        {
          toEmail: args.toEmail || args.email,
          recipientName: args.recipientName || args.name,
          customNote: args.customNote || args.note,
          demoType: 'custom_solution_quote',
          problemDescription: args.problemDescription,
          proposedSolution: args.proposedSolution,
          estimatedQuote: args.estimatedQuote,
        },
        c.env
      );
    } else if (tool === 'send_company_whatsapp' || tool === 'send_solution_quote') {
      result = await sendCompanyWhatsApp(
        {
          toPhone: args.toPhone || args.phone,
          recipientName: args.recipientName || args.name,
          customNote: args.customNote || args.note,
          demoType:
            tool === 'send_solution_quote' ? 'custom_solution_quote' : args.demoType || 'general',
          problemDescription: args.problemDescription,
          proposedSolution: args.proposedSolution,
          estimatedQuote: args.estimatedQuote,
          useTemplate: args.useTemplate !== undefined ? args.useTemplate : true,
          templateName: args.templateName,
          templateLanguage: args.templateLanguage,
        },
        c.env
      );
    } else if (tool === 'send_company_voicenote') {
      result = await sendCompanyVoiceNote(
        {
          toPhone: args.toPhone || args.phone,
          script: args.script,
          language: args.language,
        },
        c.env
      );
    } else if (tool === 'get_coldstorage_telemetry') {
      result = {
        roomNumber: args.roomNumber || 'Room-04',
        fruitType: args.fruitType || 'Packham Pears',
        temperatureCelsius: 0.5,
        relativeHumidity: 94.2,
        status: 'Optimal (ABB Drives Active)',
        co2Level: '0.8%',
      };
    } else if (tool === 'book_sme_consultation') {
      result = {
        status: 'CONFIRMED',
        bookingRef: `CB-${Date.now().toString(36).toUpperCase()}`,
        contactName: args.contactName || args.name,
        engineer: 'Clayton Reitz',
      };
    } else {
      return c.json({ success: false, error: `Unknown tool: ${tool}` }, 400);
    }

    return c.json({
      success: true,
      callId,
      tool,
      executedAt: new Date().toISOString(),
      colo: (c.req.raw as any).cf?.colo || 'CPT',
      result,
    });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

/**
 * POST /api/send-whatsapp
 * Public REST endpoint for direct test dispatches from the landing page tester form
 */
app.post('/api/send-whatsapp', async (c) => {
  try {
    const body = await c.req.json();
    const {
      toPhone,
      recipientName,
      customNote,
      demoType = 'general',
      problemDescription,
      proposedSolution,
      estimatedQuote,
      useTemplate,
      templateName,
      templateLanguage,
    } = body;

    if (!toPhone) {
      return c.json({ success: false, error: 'Phone number is required' }, 400);
    }

    const result = await sendCompanyWhatsApp(
      {
        toPhone,
        recipientName,
        customNote,
        demoType,
        problemDescription,
        proposedSolution,
        estimatedQuote,
        useTemplate: useTemplate !== undefined ? useTemplate : true,
        templateName,
        templateLanguage,
      },
      c.env
    );
    return c.json(result);
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

/**
 * GET /api/webhook/whatsapp
 * Meta Webhook Verification Endpoint (Challenge verification)
 */
app.get('/api/webhook/whatsapp', (c) => {
  const mode = c.req.query('hub.mode');
  const token = c.req.query('hub.verify_token');
  const challenge = c.req.query('hub.challenge');

  const verifyToken = c.env.WHATSAPP_VERIFY_TOKEN || 'claybytes_ceres_secret';

  if (mode === 'subscribe' && token === verifyToken) {
    console.log('[Meta Webhook Verified]');
    return c.text(challenge || '', 200);
  }

  return c.text('Forbidden: Invalid verify token', 403);
});

/**
 * POST /api/webhook/whatsapp
 * Meta Webhook Inbound Event Endpoint (Handles incoming WhatsApp text & voice notes)
 */
app.post('/api/webhook/whatsapp', async (c) => {
  try {
    const body = (await c.req.json()) as WhatsAppWebhookPayload;

    c.executionCtx?.waitUntil(
      (async () => {
        const changes = body.entry?.[0]?.changes?.[0]?.value;
        const message = changes?.messages?.[0];
        const contact = changes?.contacts?.[0]?.profile?.name || 'Friend';

        if (!message) return;

        const senderPhone = message.from;

        // Case 1: Inbound Text Message
        if (message.type === 'text' && message.text?.body) {
          const incomingText = message.text.body;
          console.log(`[WhatsApp Inbound Text from ${senderPhone}]: ${incomingText}`);

          const replyText = await processIncomingTextMessageWithGemini(incomingText, c.env);
          await sendCompanyWhatsApp(
            {
              toPhone: senderPhone,
              recipientName: contact,
              customNote: replyText,
              useTemplate: false,
            },
            c.env
          );
        }

        // Case 2: Inbound Voice Note (Audio .ogg)
        if (message.type === 'audio' && message.audio?.id) {
          const mediaId = message.audio.id;
          const mimeType = message.audio.mime_type || 'audio/ogg';
          console.log(`[WhatsApp Inbound Voice Note from ${senderPhone}], Media ID: ${mediaId}`);

          if (c.env.WHATSAPP_ACCESS_TOKEN) {
            const downloaded = await downloadMetaMedia(mediaId, c.env.WHATSAPP_ACCESS_TOKEN);
            if (downloaded) {
              const geminiResponseText = await processVoiceNoteWithGemini(
                downloaded.buffer,
                downloaded.mimeType || mimeType,
                c.env
              );

              await sendCompanyWhatsApp(
                {
                  toPhone: senderPhone,
                  recipientName: contact,
                  customNote: geminiResponseText,
                  useTemplate: false,
                },
                c.env
              );
            }
          }
        }
      })()
    );

    return c.json({ status: 'EVENT_RECEIVED' }, 200);
  } catch (err: any) {
    console.error('Meta Webhook error:', err);
    return c.json({ status: 'ERROR', error: err.message }, 500);
  }
});

/**
 * POST /api/send-voicenote
 * Public REST endpoint for test voice note dispatches
 */
app.post('/api/send-voicenote', async (c) => {
  try {
    const body = await c.req.json();
    const { toPhone, script, language } = body;

    if (!toPhone) {
      return c.json({ success: false, error: 'Phone number is required' }, 400);
    }

    const result = await sendCompanyVoiceNote({ toPhone, script, language }, c.env);
    return c.json(result);
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

/**
 * GET/POST/DELETE /mcp
 * Remote MCP Server over Streamable HTTP powered by @modelcontextprotocol/sdk
 */
app.all('/mcp', async (c) => {
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });

  const mcpServer = createMcpServer(c.env);
  await mcpServer.connect(transport);

  return transport.handleRequest(c.req.raw);
});

/**
 * Fallback route: Serve static assets (React SPA) via Cloudflare ASSETS binding
 */
app.get('*', async (c) => {
  if (c.env.ASSETS) {
    return c.env.ASSETS.fetch(c.req.raw);
  }
  return c.text('ClayBytes v3 Worker API Active', 200);
});

export default app;
