export interface Env {
  ENVIRONMENT?: string;
  TENANT_ID?: string;
  CLIBO_NAME?: string;
  CLIBO_LOCATION?: string;
  AVATAR_API_KEY?: string;
  WHATSAPP_ACCESS_TOKEN?: string;
  WHATSAPP_PHONE_NUMBER_ID?: string;
  WHATSAPP_TEMPLATE_NAME?: string;
  WHATSAPP_TEMPLATE_LANG?: string;
  LLM_API_KEY?: string;
  LIVEKIT_API_KEY?: string;
  LIVEKIT_API_SECRET?: string;
  LIVEKIT_URL?: string;
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
}

export interface SendWhatsAppParams {
  toPhone: string;
  recipientName?: string;
  customNote?: string;
  useTemplate?: boolean;
  templateName?: string;
  templateLanguage?: string;
  demoType?: 'packhouse_briefing' | 'sme_quote' | 'general' | 'custom_solution_quote';
  problemDescription?: string;
  proposedSolution?: string;
  estimatedQuote?: string;
}

export interface SendVoiceNoteParams {
  toPhone: string;
  script?: string;
  language?: 'en' | 'af';
}

export interface ToolCallPayload {
  tool: string;
  args: Record<string, any>;
  callId?: string;
  tenantId?: string;
}

export interface RateLimitResult {
  allowed: boolean;
  count: number;
  remaining: number;
  message?: string;
}
