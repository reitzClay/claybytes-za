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
  WHATSAPP_VERIFY_TOKEN?: string;
  LLM_API_KEY?: string;
  LIVEKIT_API_KEY?: string;
  LIVEKIT_API_SECRET?: string;
  LIVEKIT_URL?: string;
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
}

export interface WhatsAppWebhookMessage {
  from: string;
  id: string;
  timestamp: string;
  type: 'text' | 'audio' | 'image' | 'interactive' | 'button' | 'unknown';
  text?: {
    body: string;
  };
  audio?: {
    id: string;
    mime_type: string;
  };
}

export interface WhatsAppWebhookPayload {
  object: string;
  entry?: Array<{
    id: string;
    changes?: Array<{
      value: {
        messaging_product: string;
        metadata: {
          display_phone_number: string;
          phone_number_id: string;
        };
        contacts?: Array<{
          profile: {
            name: string;
          };
          wa_id: string;
        }>;
        messages?: WhatsAppWebhookMessage[];
      };
      field: string;
    }>;
  }>;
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
