import { Env, SendEmailParams, RateLimitResult } from '../types';

// In-memory rate limiting map (email -> timestamp array)
const emailRateLimitMap = new Map<string, number[]>();

const MAX_EMAILS_PER_24H = 5;
const WINDOW_24H_MS = 24 * 60 * 60 * 1000;

/**
 * Normalizes user-provided email addresses, converting spoken formats like
 * "john dot doe at gmail dot com" or "john at claybytes dot co dot za" into standard email syntax.
 */
export function normalizeEmail(rawEmail: string): string {
  if (!rawEmail) return '';

  let cleaned = rawEmail.trim().toLowerCase();

  // Convert spoken "at" and "dot"
  cleaned = cleaned.replace(/\s+at\s+/g, '@');
  cleaned = cleaned.replace(/\s+dot\s+/g, '.');
  cleaned = cleaned.replace(/\s+/g, '');

  return cleaned;
}

/**
 * Enforces per-email rate limiting (max 5 emails per 24 hours per address)
 */
export function checkEmailRateLimit(email: string): RateLimitResult {
  const cleanEmail = normalizeEmail(email);
  const now = Date.now();
  const timestamps = emailRateLimitMap.get(cleanEmail) || [];

  const validTimestamps = timestamps.filter((t) => now - t < WINDOW_24H_MS);
  emailRateLimitMap.set(cleanEmail, validTimestamps);

  if (validTimestamps.length >= MAX_EMAILS_PER_24H) {
    return {
      allowed: false,
      count: validTimestamps.length,
      remaining: 0,
      message: `Rate limit exceeded. Maximum ${MAX_EMAILS_PER_24H} emails per address per 24 hours.`,
    };
  }

  return {
    allowed: true,
    count: validTimestamps.length,
    remaining: MAX_EMAILS_PER_24H - validTimestamps.length,
  };
}

/**
 * Records a successful dispatch for rate limiting
 */
function recordEmailDispatch(email: string) {
  const cleanEmail = normalizeEmail(email);
  const timestamps = emailRateLimitMap.get(cleanEmail) || [];
  timestamps.push(Date.now());
  emailRateLimitMap.set(cleanEmail, timestamps);
}

function inferProposedSolution(problem: string): string {
  const p = (problem || '').toLowerCase();
  if (p.includes('call') || p.includes('phone') || p.includes('missed') || p.includes('after hours') || p.includes('reception')) {
    return '24/7 AI Voice Receptionist deployed on your business number. Answers instantly with natural human warmth, answers customer FAQs, captures job details, and sends you and the caller instant email summaries so no high-margin lead is ever lost.';
  }
  if (p.includes('spray') || p.includes('packhouse') || p.includes('cold room') || p.includes('fruit') || p.includes('gap') || p.includes('harvest')) {
    return 'Automated Packhouse Operations & Compliance Engine. Field supervisors log spray and temperature records via voice note or quick mobile intake, which auto-compile into audit-ready Global G.A.P. spreadsheets without manual paper typing.';
  }
  if (p.includes('quote') || p.includes('invoice') || p.includes('parts') || p.includes('workshop') || p.includes('mechanic')) {
    return 'Automated Job Intake & 1-Tap Quoting Agent. Captures customer parts/service requests, references your existing price sheet, and automatically drafts professional quotes sent directly to your client.';
  }
  if (p.includes('dental') || p.includes('patient') || p.includes('doctor') || p.includes('appointment')) {
    return 'POPIA-Compliant Patient Intake & 24/7 Appointment Scheduler. Automatically manages bookings, sends reminders, and handles patient inquiries without tying up front-desk staff.';
  }
  return 'Custom AI Workflow Automation Agent tailored to your exact business. Bridges your existing spreadsheets, email, and phone lines into an automated system that eliminates manual bottlenecks.';
}

/**
 * Builds HTML email content for quotes, packhouses, SMEs, and general inquiries
 */
function buildEmailTemplate(params: SendEmailParams): { subject: string; html: string; text: string } {
  const {
    recipientName = 'Friend',
    demoType = 'general',
    customNote,
    problemDescription,
    proposedSolution,
    estimatedQuote,
  } = params;

  const resolvedSolution = proposedSolution || inferProposedSolution(problemDescription || '');

  if (demoType === 'custom_solution_quote') {
    const subject = `💡 ClayBytes AI Solution Proposal for ${recipientName}`;
    const text = `Hello ${recipientName},

Thank you for discussing your operational requirements with Clayton & Clibo at ClayBytes (Ceres, Witzenberg).

1. PROBLEM IDENTIFIED:
${problemDescription || 'Operational & admin workflow bottleneck'}

2. PROPOSED SOLUTION:
${resolvedSolution}

3. NEXT STEPS & TAILORED QUOTE:
Every workflow and business is unique. Connect directly with Clayton Reitz to discuss your specific operational scope and get an exact, tailored quote.

${customNote ? `ENGINEERING NOTE:\n"${customNote}"\n\n` : ''}ABOUT CLAYBYTES:
Built by Clayton Reitz, an ex-ABB industrial automation engineer with 17+ years of experience (and 5 years in Zaandam, Netherlands 2021-2026). We build edge-native, POPIA-compliant automation that eliminates missed calls, paper bottlenecks, and audit stress.

Visit: https://claybytes.co.za
Phone / WhatsApp: (+27) 79 141 5159
Location: Ceres, Witzenberg Municipality, Western Cape`;

    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #0f172a; color: #e2e8f0; margin: 0; padding: 24px; }
    .card { max-width: 620px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.4); }
    .header { background: linear-gradient(135deg, #0b1120 0%, #1e1b4b 100%); padding: 32px 28px; border-bottom: 2px solid #4561d1; }
    .logo-badge { font-family: monospace; font-size: 11px; font-weight: 800; color: #60a5fa; letter-spacing: 2px; text-transform: uppercase; }
    .title { font-size: 24px; font-weight: 800; color: #ffffff; margin: 8px 0 4px 0; }
    .subtitle { font-size: 13px; color: #94a3b8; margin: 0; }
    .content { padding: 28px; line-height: 1.6; color: #cbd5e1; }
    .greeting { font-size: 16px; font-weight: 600; color: #ffffff; margin-bottom: 16px; }
    .box { background: #0f172a; border: 1px solid #3b82f6; border-left: 4px solid #3b82f6; border-radius: 10px; padding: 18px; margin: 20px 0; }
    .box-title { font-size: 11px; font-family: monospace; font-weight: 700; color: #93c5fd; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; }
    .box-content { font-size: 14px; color: #f1f5f9; }
    .quote-box { background: #0b192c; border: 1px solid #10b981; border-left: 4px solid #10b981; border-radius: 10px; padding: 18px; margin: 20px 0; }
    .quote-title { font-size: 11px; font-family: monospace; font-weight: 700; color: #6ee7b7; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; }
    .quote-content { font-size: 14px; font-weight: 500; color: #ffffff; line-height: 1.5; }
    .note-box { background: #1a2234; border: 1px dashed #64748b; border-radius: 8px; padding: 14px; margin: 16px 0; font-size: 13px; color: #cbd5e1; }
    .cta-button { display: inline-block; background: #3b82f6; color: #ffffff !important; font-weight: 700; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-size: 14px; margin-top: 10px; }
    .footer { background: #090d16; padding: 20px 28px; font-size: 12px; color: #64748b; border-top: 1px solid #1e293b; text-align: center; }
    .footer a { color: #60a5fa; text-decoration: none; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div class="logo-badge">CLAYBYTES • AI WORKFLOW AUTOMATION</div>
      <h1 class="title">Tailored AI Solution Proposal</h1>
      <p class="subtitle">Prepared for ${recipientName} • Ceres, Witzenberg Valley</p>
    </div>
    <div class="content">
      <p class="greeting">Hello ${recipientName},</p>
      <p>Thank you for discussing your operational requirements with Clayton and Clibo today. Below is the tailored action plan for your business:</p>

      <div class="box">
        <div class="box-title">1. Operational Problem Identified</div>
        <div class="box-content">${problemDescription || 'Admin bottleneck, missed incoming inquiries, or manual record keeping.'}</div>
      </div>

      <div class="box">
        <div class="box-title">2. Proposed ClayBytes Solution</div>
        <div class="box-content">${resolvedSolution}</div>
      </div>

      <div class="quote-box">
        <div class="quote-title">3. Next Steps & Tailored Quote</div>
        <div class="quote-content">Every operational workflow is unique. Connect directly with Clayton Reitz to discuss your specific setup and get a personalized, transparent quote.</div>
      </div>

      ${customNote ? `<div class="note-box"><strong>📝 Engineer Note:</strong> "${customNote}"</div>` : ''}

      <div style="margin: 28px 0 16px 0; text-align: center;">
        <a href="https://claybytes.co.za#contact" class="cta-button">Discuss With Clayton & Get Quote →</a>
      </div>

      <p style="font-size: 13px; color: #94a3b8; margin-top: 24px;">
        <em>You can reply directly to this email or call Clayton directly at (+27) 79 141 5159 to discuss or schedule an on-site consult.</em>
      </p>
    </div>
    <div class="footer">
      <strong>ClayBytes (Pty) Ltd</strong> • CIPC: 2026/960006/07 • B-BBEE Level 1<br>
      Ex-ABB Industrial Automation Engineering • Ceres, Witzenberg, Western Cape<br>
      <a href="https://claybytes.co.za">claybytes.co.za</a> • <a href="mailto:info@claybytes.co.za">info@claybytes.co.za</a>
    </div>
  </div>
</body>
</html>`;

    return { subject, html, text };
  }

  // General company overview template
  const subject = `⚙️ ClayBytes Ceres AI & Automation Overview for ${recipientName}`;
  const text = `Hello ${recipientName},

Greetings from ClayBytes in Ceres, Witzenberg!

ClayBytes builds vertical AI and workflow automation for South African businesses that rely on phone calls, emails, and spreadsheets:
1. Agri & Packhouse Telemetry (Cold-room monitoring, GlobalG.A.P. spray logging).
2. 24/7 SME & Contractor Receptionist (Never miss a client call or quote while out on site).
3. Live WebRTC Clibo Voice & Email Assistant.

${customNote ? `Note from Clibo:\n"${customNote}"\n\n` : ''}Founder: Clayton Reitz (Ex-ABB Industrial Automation Engineer with 17+ years experience)
Website: https://claybytes.co.za
Direct line: (+27) 79 141 5159`;

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #0f172a; color: #e2e8f0; margin: 0; padding: 24px; }
    .card { max-width: 600px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 16px; overflow: hidden; }
    .header { background: linear-gradient(135deg, #0b1120 0%, #1e1b4b 100%); padding: 28px; border-bottom: 2px solid #4561d1; }
    .title { font-size: 22px; font-weight: 800; color: #ffffff; margin: 8px 0 0 0; }
    .content { padding: 28px; line-height: 1.6; color: #cbd5e1; }
    .footer { background: #090d16; padding: 18px; font-size: 12px; color: #64748b; text-align: center; }
    .footer a { color: #60a5fa; text-decoration: none; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div style="font-family: monospace; font-size: 11px; color: #60a5fa; letter-spacing: 2px;">CLAYBYTES • CERES WITZENBERG</div>
      <h1 class="title">Enterprise Automation & Clibo AI</h1>
    </div>
    <div class="content">
      <p>Hello <strong>${recipientName}</strong>,</p>
      <p>Thank you for connecting with <strong>Clibo</strong> and ClayBytes today!</p>
      <p>ClayBytes is an industrial-grade vertical AI studio founded by <strong>Clayton Reitz</strong> (ex-ABB industrial automation engineer with 17+ years of experience). We help local businesses in the Witzenberg valley eliminate missed customer inquiries, automate paper-heavy compliance, and bridge existing spreadsheets to instant digital workflows.</p>

      ${customNote ? `<div style="background: #0f172a; border-left: 3px solid #60a5fa; padding: 14px; margin: 18px 0; border-radius: 6px;"><strong>Note:</strong> ${customNote}</div>` : ''}

      <p>Feel free to reply directly to this email or visit our website at <a href="https://claybytes.co.za" style="color: #60a5fa;">claybytes.co.za</a> to book an on-site consult.</p>
    </div>
    <div class="footer">
      ClayBytes (Pty) Ltd • Ceres, Witzenberg, Western Cape<br>
      <a href="mailto:info@claybytes.co.za">info@claybytes.co.za</a> • (+27) 79 141 5159
    </div>
  </div>
</body>
</html>`;

  return { subject, html, text };
}

/**
 * Dispatches an email via Brevo REST API v3 using the verified sender info@claybytes.co.za
 */
export async function sendCompanyEmail(params: SendEmailParams, env: Env) {
  const { toEmail, recipientName = 'Friend' } = params;

  if (!toEmail) {
    return { success: false, error: 'Recipient email address is required' };
  }

  const cleanEmail = normalizeEmail(toEmail);
  if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
    return { success: false, error: `Invalid email address format: "${toEmail}"` };
  }

  const rateCheck = checkEmailRateLimit(cleanEmail);
  if (!rateCheck.allowed) {
    return {
      success: false,
      rateLimited: true,
      error: rateCheck.message,
    };
  }

  const brevoApiKey = env.BREVO_API_KEY || 'your_brevo_api_key_here';

  const { subject, html, text } = buildEmailTemplate(params);

  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': brevoApiKey,
      },
      body: JSON.stringify({
        sender: {
          name: 'Clayton Reitz | ClayBytes',
          email: 'info@claybytes.co.za',
        },
        to: [
          {
            email: cleanEmail,
            name: recipientName,
          },
        ],
        bcc:
          cleanEmail !== 'info@claybytes.co.za' && cleanEmail !== 'reitzclayton@gmail.com'
            ? [{ email: 'info@claybytes.co.za', name: 'Clayton Reitz (Lead BCC)' }]
            : undefined,
        replyTo: {
          email: 'info@claybytes.co.za',
          name: 'Clayton Reitz',
        },
        subject,
        htmlContent: html,
        textContent: text,
      }),
    });

    const data = (await response.json()) as any;

    if (!response.ok) {
      console.error('[Brevo Email Error]:', data);
      return {
        success: false,
        error: data.message || 'Failed to dispatch email via Brevo',
        details: data,
      };
    }

    recordEmailDispatch(cleanEmail);
    return {
      success: true,
      mode: 'live_brevo_api',
      messageId: data.messageId,
      recipient: cleanEmail,
      subject,
      remainingQuota: rateCheck.remaining - 1,
    };
  } catch (err: any) {
    console.error('[Brevo Dispatch Exception]:', err);
    return {
      success: false,
      error: err.message || 'Network exception while dispatching email',
    };
  }
}
