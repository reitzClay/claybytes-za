import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { AccessToken } from 'livekit-server-sdk';
import { Env, ToolCallPayload, WhatsAppWebhookPayload } from './types';
import { CLIBO_SYSTEM_PROMPT } from './prompt';
import {
  sendCompanyWhatsApp,
  sendCompanyVoiceNote,
  checkRateLimit,
  downloadMetaMedia,
  processVoiceNoteWithGemini,
  processIncomingTextMessageWithGemini,
} from './tools/whatsapp';
import { createMcpServer } from './mcp/server';

const app = new Hono<{ Bindings: Env }>();

// Enable CORS for all API endpoints
app.use('/api/*', cors());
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
      liveKitUrl: c.env.LIVEKIT_URL || 'wss://claybytes-p-5jgfi75x.livekit.cloud',
    },
    timestamp: new Date().toISOString(),
  });
});

/**
 * POST /api/token
 * Mints LiveKit AccessToken and returns { serverUrl, token, participantToken } for @livekit/components-react useSession
 */
app.post('/api/token', async (c) => {
  try {
    const body = await c.req.json().catch(() => ({}));
    const { language = 'en', recipientPhone, roomName = 'ceres-clibo-room' } = body;

    const colo = (c.req.raw as any).cf?.colo || 'CPT-EDGE';
    const participantIdentity = `user_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    const livekitUrl = c.env.LIVEKIT_URL || 'wss://claybytes-p-5jgfi75x.livekit.cloud';

    let token = `simulated_token_${participantIdentity}`;

    // Mint live LiveKit AccessToken if secrets exist
    if (c.env.LIVEKIT_API_KEY && c.env.LIVEKIT_API_SECRET) {
      const at = new AccessToken(c.env.LIVEKIT_API_KEY, c.env.LIVEKIT_API_SECRET, {
        identity: participantIdentity,
        name: 'Witzenberg Visitor',
        ttl: '15m',
      });

      at.addGrant({
        room: roomName,
        roomJoin: true,
        canPublish: true,
        canSubscribe: true,
      });

      token = await at.toJwt();
    }

    return c.json({
      success: true,
      sessionId: participantIdentity,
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
    const { language = 'en', recipientPhone, roomName = 'ceres-clibo-room' } = body;

    const colo = (c.req.raw as any).cf?.colo || 'CPT-EDGE';
    const participantIdentity = `user_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    const livekitUrl = c.env.LIVEKIT_URL || 'wss://claybytes-p-5jgfi75x.livekit.cloud';

    let token = `simulated_token_${participantIdentity}`;

    // Mint live LiveKit AccessToken if secrets exist
    if (c.env.LIVEKIT_API_KEY && c.env.LIVEKIT_API_SECRET) {
      const at = new AccessToken(c.env.LIVEKIT_API_KEY, c.env.LIVEKIT_API_SECRET, {
        identity: participantIdentity,
        name: 'Witzenberg Visitor',
        ttl: '15m',
      });

      at.addGrant({
        room: roomName,
        roomJoin: true,
        canPublish: true,
        canSubscribe: true,
      });

      token = await at.toJwt();
    }

    return c.json({
      success: true,
      sessionId: participantIdentity,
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
    const payload = (await c.req.json()) as ToolCallPayload;
    const { tool, args, callId = `call_${Date.now()}` } = payload;

    console.log(`[MCP Tool Call] ${tool}`, args);

    let result: any;
    if (tool === 'send_company_whatsapp' || tool === 'send_solution_quote') {
      result = await sendCompanyWhatsApp(
        {
          toPhone: args.toPhone || args.phone,
          recipientName: args.recipientName || args.name,
          customNote: args.customNote || args.note,
          demoType: tool === 'send_solution_quote' ? 'custom_solution_quote' : (args.demoType || 'general'),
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
        contactName: args.contactName,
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

    // Acknowledge Meta immediately to prevent retry loops
    c.executionCtx?.waitUntil(
      (async () => {
        const changes = body.entry?.[0]?.changes?.[0]?.value;
        const message = changes?.messages?.[0];
        const contact = changes?.contacts?.[0]?.profile?.name || 'Friend';

        if (!message) return;

        const senderPhone = message.from; // e.g. 27821234567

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
              useTemplate: false, // Freeform response inside active 24h window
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

              // Send synthesized text & task breakdown back to WhatsApp user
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
 * GET/POST /mcp
 * Remote MCP Server over HTTP endpoint powered by @modelcontextprotocol/sdk
 */
app.all('/mcp/*', async (c) => {
  const mcpServer = createMcpServer(c.env);

  if (c.req.method === 'GET') {
    return c.json({
      name: 'ClayBytes-Ceres-MCP',
      version: '3.0.0',
      transport: 'HTTP/SSE',
      tools: [
        'send_company_whatsapp',
        'send_company_voicenote',
        'get_coldstorage_telemetry',
        'book_sme_consultation',
      ],
      description: 'Remote MCP Server for ClayBytes v3 on Cloudflare Workers edge (Ceres, Witzenberg).',
    });
  }

  return c.json({
    jsonrpc: '2.0',
    result: {
      server: 'ClayBytes-Ceres-MCP',
      status: 'active',
      transport: 'HTTP',
    },
  });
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
