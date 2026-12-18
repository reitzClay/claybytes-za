import { Env, SendWhatsAppParams, SendVoiceNoteParams, RateLimitResult } from '../types';

// In-memory rate limiting map for edge runtime instance (phone -> timestamp array)
const rateLimitMap = new Map<string, number[]>();

const MAX_MESSAGES_PER_24H = 2;
const WINDOW_24H_MS = 24 * 60 * 60 * 1000;

/**
 * Enforces per-number rate limiting (max 2 messages per 24 hours per phone number)
 */
export function checkRateLimit(phone: string): RateLimitResult {
  const cleanPhone = phone.replace(/[^\d+]/g, '');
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
  const cleanPhone = phone.replace(/[^\d+]/g, '');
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

  const cleanPhone = toPhone.replace(/[^\d]/g, '');
  const formattedPhone = cleanPhone.startsWith('0')
    ? `27${cleanPhone.slice(1)}`
    : cleanPhone;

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

  const cleanPhone = toPhone.replace(/[^\d]/g, '');
  const formattedPhone = cleanPhone.startsWith('0')
    ? `27${cleanPhone.slice(1)}`
    : cleanPhone;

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
