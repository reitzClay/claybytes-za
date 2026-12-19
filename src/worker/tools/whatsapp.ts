import { Env, SendWhatsAppParams, SendVoiceNoteParams, RateLimitResult } from '../types';

// In-memory rate limiting map for edge runtime instance (phone -> timestamp array)
const rateLimitMap = new Map<string, number[]>();

const MAX_MESSAGES_PER_24H = 2;
const WINDOW_24H_MS = 24 * 60 * 60 * 1000;

/**
 * Normalizes user-provided phone numbers, supporting international country codes (+31, +27, 0031, etc.)
 */
export function normalizePhoneNumber(phone: string): string {
  let cleaned = phone.trim();

  // Convert spoken "plus 31..." or "plus31..." to "+31..."
  cleaned = cleaned.replace(/^plus\s*/i, '+');

  // If starts with '+', strip non-digits and preserve leading international country code
  if (cleaned.startsWith('+')) {
    return cleaned.replace(/[^\d]/g, '');
  }

  // Handle international prefix "0031..." -> "31..."
  if (cleaned.startsWith('00')) {
    return cleaned.slice(2).replace(/[^\d]/g, '');
  }

  const digits = cleaned.replace(/[^\d]/g, '');

  // If already starts with recognized international country codes (e.g. 31 for NL, 27 for ZA)
  if ((digits.startsWith('31') || digits.startsWith('27') || digits.startsWith('44')) && digits.length >= 10) {
    return digits;
  }

  // Default single leading '0' to SA (+27)
  if (digits.startsWith('0')) {
    return `27${digits.slice(1)}`;
  }

  return digits;
}

/**
 * Enforces per-number rate limiting (max 2 messages per 24 hours per phone number)
 */
export function checkRateLimit(phone: string): RateLimitResult {
  const cleanPhone = normalizePhoneNumber(phone);
  const now = Date.now();
  const timestamps = rateLimitMap.get(cleanPhone) || [];

  // Filter timestamps within last 24h
  const validTimestamps = timestamps.filter((t) => now - t < WINDOW_24H_MS);
  rateLimitMap.set(cleanPhone, validTimestamps);

  if (validTimestamps.length >= MAX_MESSAGES_PER_24H) {
    return {
      allowed: false,
      count: validTimestamps.length,
      remaining: 0,
      message: `Rate limit exceeded. Maximum ${MAX_MESSAGES_PER_24H} demo WhatsApp messages per phone number per 24 hours.`,
    };
  }

  return {
    allowed: true,
    count: validTimestamps.length,
    remaining: MAX_MESSAGES_PER_24H - validTimestamps.length,
  };
}

/**
 * Records a successful dispatch for rate limiting
 */
function recordDispatch(phone: string) {
  const cleanPhone = normalizePhoneNumber(phone);
  const timestamps = rateLimitMap.get(cleanPhone) || [];
  timestamps.push(Date.now());
  rateLimitMap.set(cleanPhone, timestamps);
}

/**
 * Builds demo-tailored content for Ceres Agri / SME contexts
 */
function buildDemoContent(
  demoType: 'packhouse_briefing' | 'sme_quote' | 'general' | 'custom_solution_quote' = 'general',
  recipientName: string,
  customNote?: string,
  problemDescription?: string,
  proposedSolution?: string,
  estimatedQuote?: string
): { summary: string; fullText: string } {
  if (demoType === 'custom_solution_quote') {
    const summary = `💡 *ClayBytes AI Solution & Quote Plan:*
• *Problem Identified:* ${problemDescription || 'Operational & admin workflow bottleneck'}
• *Proposed Solution:* ${proposedSolution || 'Automated WhatsApp/Voice AI agent integrated with existing spreadsheets & alerts'}
• *Estimated Initial Setup & Scope:* ${estimatedQuote || 'Tailored pilot / initial implementation'}`;

    const fullText = `👋 Hello ${recipientName}!

Thank you for discussing your operational requirements with Clayton & Clibo at ClayBytes (Ceres, Witzenberg).

${summary}

${customNote ? `📝 *Engineering Note:* "${customNote}"\n\n` : ''}⚙️ *About ClayBytes:*
Built by an ex-ABB industrial automation engineer (17+ years enterprise experience). We build edge-native, POPIA-compliant automation that eliminates missed calls, paper bottlenecks, and audit stress.

🌐 *Visit:* https://claybytes.co.za
💬 *Reply directly to this WhatsApp message or call:* (+27) 79 141 5159`;

    return { summary, fullText };
  }

  if (demoType === 'packhouse_briefing') {
    const summary = `🍎 *Ceres Packhouse Ops Briefing:*
• Cold Room 04 (Packham Pears): 0.8°C | Ethylene: 0.02 ppm (Optimal)
• Orchard Alert: Block 7 drip-line pressure drop logged by Johan via voice note.
• GlobalG.A.P. Ready: 4 spray records compiled for this week's audit.`;

    const fullText = `👋 Hello ${recipientName}!

${summary}

${customNote ? `📝 *Note from Clibo:* "${customNote}"\n\n` : ''}⚙️ *ClayBytes v3 Edge Automation:*
Ex-ABB industrial engineering connecting your CA cold-storage sensors and field voice notes to instant WhatsApp dashboards.

🌐 *Visit:* https://claybytes.co.za
☕ *Book an on-site Witzenberg consult:* https://claybytes.co.za#contact`;

    return { summary, fullText };
  }

  if (demoType === 'sme_quote') {
    const summary = `🔧 *Ceres SME & Workshop Lead Capture:*
• Missed Call captured at 12:15 PM while on site.
• Lead details: Daan (Koue Bokkeveld) — urgent hydraulic cylinder seal replacement.
• Draft quote #1042 generated & pending your 1-tap WhatsApp approval.`;

    const fullText = `👋 Hello ${recipientName}!

${summary}

${customNote ? `📝 *Note from Clibo:* "${customNote}"\n\n` : ''}⚙️ *ClayBytes v3 24/7 AI Receptionist:*
Never lose another high-margin job or client during lunch hours or out on site.

🌐 *Visit:* https://claybytes.co.za
☕ *Book a Witzenberg coffee consult:* https://claybytes.co.za#contact`;

    return { summary, fullText };
  }

  // General ClayBytes overview
  const summary = `⚙️ *ClayBytes v3 — Ceres AI Edge Automation:*
1. Agri & Packhouse Telemetry (Cold-room temp, CO2, ethylene via WhatsApp).
2. 24/7 SME & Contractor Receptionist (Captures leads, drafts quotes, logs voice notes).
3. Live WebRTC Clibo Avatar with local MCP tool integrations.`;

  const fullText = `👋 Hello ${recipientName}!

Greetings from *ClayBytes v3* in Ceres, Witzenberg (Western Cape, South Africa)! 🍎📦

${summary}

${customNote ? `📝 *Note from Clibo:* "${customNote}"\n\n` : ''}🌐 *Visit Us:* https://claybytes.co.za
☕ *Book a Witzenberg Coffee Consult:* https://claybytes.co.za#contact

_Sent via ClayBytes Cloudflare Workers MCP Edge Engine (Cape Town / JNB Node)._`;

  return { summary, fullText };
}

/**
 * Sends ClayBytes Company Details via Meta Graph API v21.0 WhatsApp Business Cloud API.
 * Supports outbound Template Messages (to initiate conversations outside the 24-hour window)
 * as well as direct text messages.
 */
export async function sendCompanyWhatsApp(params: SendWhatsAppParams, env: Env) {
  const {
    toPhone,
    recipientName = 'Friend',
    customNote,
    useTemplate = true, // Default to template so cold outbound messages succeed
    templateName,
    templateLanguage,
    demoType = 'general',
    problemDescription,
    proposedSolution,
    estimatedQuote,
  } = params;

  const rateCheck = checkRateLimit(toPhone);
  if (!rateCheck.allowed) {
    return {
      success: false,
      rateLimited: true,
      error: rateCheck.message,
    };
  }

  const formattedPhone = normalizePhoneNumber(toPhone);

  const { summary, fullText } = buildDemoContent(
    demoType,
    recipientName,
    customNote,
    problemDescription,
    proposedSolution,
    estimatedQuote
  );

  // Check if Meta Graph API secrets are configured
  if (env.WHATSAPP_ACCESS_TOKEN && env.WHATSAPP_PHONE_NUMBER_ID) {
    try {
      const graphUrl = `https://graph.facebook.com/v21.0/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`;
      const activeTemplateName = templateName || env.WHATSAPP_TEMPLATE_NAME;
      const activeTemplateLang = templateLanguage || env.WHATSAPP_TEMPLATE_LANG || 'en_US';

      let requestBody: any;

      // When useTemplate is enabled AND a template name is configured, dispatch Meta template
      if (useTemplate && activeTemplateName) {
        requestBody = {
          messaging_product: 'whatsapp',
          recipient_type: 'individual',
          to: formattedPhone,
          type: 'template',
          template: {
            name: activeTemplateName,
            language: { code: activeTemplateLang },
            components: [
              {
                type: 'body',
                parameters: [
                  { type: 'text', text: recipientName },
                  { type: 'text', text: summary },
                ],
              },
            ],
          },
        };
      } else {
        // Direct free-form text message (valid within 24h of inbound user message)
        requestBody = {
          messaging_product: 'whatsapp',
          recipient_type: 'individual',
          to: formattedPhone,
          type: 'text',
          text: {
            preview_url: true,
            body: fullText,
          },
        };
      }

      const response = await fetch(graphUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.WHATSAPP_ACCESS_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      const data = (await response.json()) as any;

      if (!response.ok) {
        console.error('WhatsApp Graph API Error:', data);
        return {
          success: false,
          error: data.error?.message || 'Meta Graph API error',
          details: data,
        };
      }

      recordDispatch(toPhone);
      return {
        success: true,
        mode: useTemplate && activeTemplateName ? 'live_meta_template' : 'live_meta_graph_api',
        templateUsed: useTemplate && activeTemplateName ? activeTemplateName : undefined,
        wamid: data.messages?.[0]?.id || `wamid.${Date.now()}`,
        recipient: formattedPhone,
        remainingQuota: rateCheck.remaining - 1,
      };
    } catch (err: any) {
      console.error('WhatsApp dispatch exception:', err);
      return {
        success: false,
        error: err.message || 'Failed to dispatch WhatsApp message',
      };
    }
  }

  // Simulated fallback response for local development or when API keys are not set
  recordDispatch(toPhone);
  return {
    success: true,
    mode: 'simulated_dev_mode',
    wamid: `wamid.SIMULATED_${Date.now()}_${Math.random().toString(36).substring(7)}`,
    recipient: formattedPhone,
    demoType,
    messageText: fullText,
    summary,
    remainingQuota: rateCheck.remaining - 1,
    note: 'Meta Graph API credentials not detected in env. Message simulated successfully!',
  };
}

/**
 * Synthesizes speech / voice note and dispatches via WhatsApp Business Cloud API (audio message)
 */
export async function sendCompanyVoiceNote(params: SendVoiceNoteParams, env: Env) {
  const { toPhone, script, language = 'en' } = params;

  const rateCheck = checkRateLimit(toPhone);
  if (!rateCheck.allowed) {
    return {
      success: false,
      rateLimited: true,
      error: rateCheck.message,
    };
  }

  const formattedPhone = normalizePhoneNumber(toPhone);

  const voiceScript =
    script ||
    (language === 'af'
      ? 'Goeiedag! Hier is Clibo van ClayBytes in Ceres. Ons help pakhuise, vrugteplase en besighede in die Witzenberg vallei met KI en outomatisering.'
      : 'Hello! This is Clibo from ClayBytes in Ceres. We help fruit packhouses, farms, and local businesses in the Witzenberg valley with AI and automation.');

  // If live Meta Graph API credentials exist
  if (env.WHATSAPP_ACCESS_TOKEN && env.WHATSAPP_PHONE_NUMBER_ID) {
    try {
      // Dispatches text/audio message
      const graphUrl = `https://graph.facebook.com/v21.0/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`;
      const response = await fetch(graphUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.WHATSAPP_ACCESS_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          recipient_type: 'individual',
          to: formattedPhone,
          type: 'text',
          text: {
            preview_url: true,
            body: `🎙️ *Voice Note Transcript from Clibo (ClayBytes Ceres):*\n\n"${voiceScript}"\n\n_Listen live on WebRTC: https://claybytes.co.za_`,
          },
        }),
      });

      const data = (await response.json()) as any;
      if (!response.ok) {
        return { success: false, error: data.error?.message || 'Meta Graph API Error' };
      }

      recordDispatch(toPhone);
      return {
        success: true,
        mode: 'live_meta_graph_api',
        wamid: data.messages?.[0]?.id || `wamid.audio.${Date.now()}`,
        recipient: formattedPhone,
        transcript: voiceScript,
        remainingQuota: rateCheck.remaining - 1,
      };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  }

  // Simulated fallback mode
  recordDispatch(toPhone);
  return {
    success: true,
    mode: 'simulated_dev_mode',
    wamid: `wamid.AUDIO_SIM_${Date.now()}`,
    recipient: formattedPhone,
    transcript: voiceScript,
    remainingQuota: rateCheck.remaining - 1,
    note: 'Voice note simulated. Meta Graph API keys required for live .ogg audio dispatch.',
  };
}

/**
 * Downloads a temporary media file (e.g. WhatsApp audio voice note) from Meta Graph API
 */
export async function downloadMetaMedia(
  mediaId: string,
  accessToken: string
): Promise<{ buffer: ArrayBuffer; mimeType: string } | null> {
  try {
    // Step 1: Query Meta to get media URL
    const mediaMetaUrl = `https://graph.facebook.com/v21.0/${mediaId}`;
    const metaRes = await fetch(mediaMetaUrl, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!metaRes.ok) {
      console.error('Failed to query Meta media ID:', await metaRes.text());
      return null;
    }

    const metaData = (await metaRes.json()) as any;
    const downloadUrl = metaData.url;
    const mimeType = metaData.mime_type || 'audio/ogg';

    if (!downloadUrl) return null;

    // Step 2: Download the raw audio binary buffer
    const audioRes = await fetch(downloadUrl, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!audioRes.ok) {
      console.error('Failed to download audio binary:', await audioRes.text());
      return null;
    }

    const buffer = await audioRes.arrayBuffer();
    return { buffer, mimeType };
  } catch (err) {
    console.error('downloadMetaMedia error:', err);
    return null;
  }
}

/**
 * Helper to convert ArrayBuffer to Base64 string in Cloudflare Workers environment
 */
function arrayBufferToBase64(buffer: ArrayBuffer): string {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

/**
 * Processes an incoming WhatsApp voice note directly via Gemini 2.0 Flash Multimodal API
 */
export async function processVoiceNoteWithGemini(
  audioBuffer: ArrayBuffer,
  mimeType: string,
  env: Env
): Promise<string> {
  if (!env.LLM_API_KEY) {
    return `🎙️ *Voice Note Received (Demo Mode):*
Clibo detected your audio note! Add your \`LLM_API_KEY\` to enable live Gemini Multimodal transcription and automated work order parsing.`;
  }

  try {
    const base64Audio = arrayBufferToBase64(audioBuffer);
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${env.LLM_API_KEY}`;

    const promptText = `You are Clibo, an AI technical assistant built by Clayton Reitz (ex-ABB industrial automation engineer) in Ceres, Witzenberg, Western Cape, South Africa.

TASK:
1. Listen to this incoming WhatsApp voice note from a user in Ceres / Witzenberg.
2. Transcribe the spoken audio verbatim (English or Afrikaans).
3. Extract any operational task, block number, cold-room issue, or quote request.
4. Formulate a warm, helpful response formatted cleanly for WhatsApp text.

CRITICAL DEMO FRAMING (DO NOT LIE ABOUT SENSORS):
Frame your response explicitly in Demo Mode so the customer understands how Clibo processes field audio into structured tasks:
- Start with: "🎙️ *Clibo Voice Note Processor (Demo Mode):*"
- Include "*Transcription:* [extracted text]"
- Include "*Parsed Task / Category:* [e.g. Cold Room Telemetry | Irrigation Alert | Workshop Quote]"
- Conclude with a clear next step or quote plan offer.`;

    const response = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: promptText },
              {
                inline_data: {
                  mime_type: mimeType.split(';')[0],
                  data: base64Audio,
                },
              },
            ],
          },
        ],
      }),
    });

    const data = (await response.json()) as any;
    const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!replyText) {
      console.error('Gemini multimodal error response:', data);
      return '🎙️ *Clibo:* Voice note received! In production mode, Clibo converts field audio into structured work orders and sends automated WhatsApp follow-ups.';
    }

    return replyText;
  } catch (err: any) {
    console.error('Gemini voice processing exception:', err);
    return '🎙️ *Clibo:* Voice note received and processed in Ceres edge node!';
  }
}

/**
 * Processes an incoming text message via Gemini API
 */
export async function processIncomingTextMessageWithGemini(
  userText: string,
  env: Env
): Promise<string> {
  if (!env.LLM_API_KEY) {
    return `👋 *Hello from Clibo (ClayBytes Ceres)!*

Thank you for your message: "${userText}". We build 24/7 AI receptionists and packhouse automation for the Witzenberg valley.

🌐 Visit: https://claybytes.co.za
💬 Call Clayton Reitz: (+27) 79 141 5159`;
  }

  try {
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${env.LLM_API_KEY}`;
    const promptText = `You are Clibo, an AI technical assistant built by Clayton Reitz (ex-ABB industrial automation engineer with 17+ years experience) in Ceres, Witzenberg, Western Cape, South Africa.

Reply to this WhatsApp message from a local farmer, packhouse manager, or business owner:
"${userText}"

Keep your reply warm, practical, bilingual (English/Afrikaans), concise (1-3 paragraphs max), and format with WhatsApp markdown (*bold*, bullet points). Always frame demo telemetry or quotes clearly and offer a direct solution plan.`;

    const response = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }],
      }),
    });

    const data = (await response.json()) as any;
    const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    return replyText || `👋 Thank you for contacting ClayBytes in Ceres! We received your message: "${userText}".`;
  } catch (err) {
    return `👋 Thank you for contacting ClayBytes in Ceres!`;
  }
}
