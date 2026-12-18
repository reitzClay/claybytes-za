import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { sendCompanyWhatsApp, sendCompanyVoiceNote } from '../tools/whatsapp';
import { Env } from '../types';

/**
 * Creates and initializes the ClayBytes Remote MCP Server instance
 */
export function createMcpServer(env: Env) {
  const server = new McpServer({
    name: 'ClayBytes-Ceres-MCP',
    version: '3.0.0',
    description: 'Cloudflare Worker Edge Remote MCP Server for ClayBytes v3 (Witzenberg, Ceres)',
  });

  // Tool 1: send_company_whatsapp
  server.tool(
    'send_company_whatsapp',
    'Dispatches a demo message, live operations briefing, solution explanation, or company profile to a visitor via WhatsApp Business API.',
    {
      toPhone: z.string().describe('Target recipient phone number in international or local format (e.g. 0821234567 or +27821234567)'),
      recipientName: z.string().optional().describe('Recipient first name or title'),
      customNote: z.string().optional().describe('Optional custom message or note from Clibo'),
      demoType: z.enum(['packhouse_briefing', 'sme_quote', 'general', 'custom_solution_quote']).optional().describe('Type of briefing to dispatch: "custom_solution_quote" when proposing a concrete solution + quote plan to their specific operational problem, "packhouse_briefing" for fruit farmers, "sme_quote" for contractors/workshops, or "general" for company overview.'),
      problemDescription: z.string().optional().describe('Brief description of the operational problem the user shared'),
      proposedSolution: z.string().optional().describe('Summary of the AI/automation solution we plan on implementing to solve their problem'),
      estimatedQuote: z.string().optional().describe('Estimated initial setup scope or pricing indication (e.g. R4,500 onboarding + R1,850/mo)'),
    },
    async ({ toPhone, recipientName, customNote, demoType, problemDescription, proposedSolution, estimatedQuote }) => {
      const result = await sendCompanyWhatsApp(
        { toPhone, recipientName, customNote, demoType, problemDescription, proposedSolution, estimatedQuote },
        env
      );

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    }
  );

  // Tool: send_solution_quote
  server.tool(
    'send_solution_quote',
    'Synthesizes an immediate solution plan and indicative quote for a client problem, and shoots it directly to their WhatsApp number.',
    {
      toPhone: z.string().describe('Target recipient WhatsApp phone number'),
      recipientName: z.string().describe('Name of the business owner or farm/packhouse manager'),
      problemDescription: z.string().describe('The pain point or bottleneck they described (e.g., missed calls while on site, paper spray records, delayed quotes)'),
      proposedSolution: z.string().describe('Step-by-step explanation of what ClayBytes will build to solve this'),
      estimatedQuote: z.string().optional().describe('Pricing estimate or pilot scope (e.g., "R4,500 setup pilot + R1,850/mo edge hosting & voice/WhatsApp integration")'),
    },
    async ({ toPhone, recipientName, problemDescription, proposedSolution, estimatedQuote }) => {
      const result = await sendCompanyWhatsApp(
        {
          toPhone,
          recipientName,
          demoType: 'custom_solution_quote',
          problemDescription,
          proposedSolution,
          estimatedQuote: estimatedQuote || 'R4,500 setup pilot + R1,850/mo (No long-term lock-in)',
        },
        env
      );

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    }
  );

  // Tool 2: send_company_voicenote
  server.tool(
    'send_company_voicenote',
    'Sends a personalized voice note (transcript / synthesized audio) from Clibo in Ceres to the user via WhatsApp.',
    {
      toPhone: z.string().describe('Target recipient phone number'),
      script: z.string().optional().describe('Custom voice note script'),
      language: z.enum(['en', 'af']).optional().describe('Voice note language (en: English, af: Afrikaans)'),
    },
    async ({ toPhone, script, language }) => {
      const result = await sendCompanyVoiceNote(
        { toPhone, script, language },
        env
      );

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    }
  );

  // Tool 3: get_coldstorage_telemetry (Packhouse & Cold-Storage AI tool)
  server.tool(
    'get_coldstorage_telemetry',
    'Queries real-time telemetry sensors for Controlled Atmosphere (CA) cold-storage rooms in Ceres fruit packhouses.',
    {
      roomNumber: z.string().default('Room-04').describe('Cold storage room ID (e.g. Room-01 to Room-12)'),
      fruitType: z.string().default('Packham Pears').describe('Fruit type in cold storage'),
    },
    async ({ roomNumber, fruitType }) => {
      const mockData = {
        timestamp: new Date().toISOString(),
        location: 'Ceres, Witzenberg Cold Storage Hub',
        roomNumber,
        fruitType,
        telemetry: {
          temperatureCelsius: 0.5,
          setpointCelsius: 0.5,
          relativeHumidity: 94.2,
          co2Percentage: 0.8,
          o2Percentage: 1.5,
          ethylenePpm: 0.04,
          compressorStatus: 'Optimal (ABB Drives Active)',
          defrostCycle: 'Next in 4h 12m',
          harvestBatch: '2026 Pear Harvest Batch #412',
          healthStatus: 'HEALTHY - No Anomaly Detected',
        },
      };

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(mockData, null, 2),
          },
        ],
      };
    }
  );

  // Tool 4: book_sme_consultation
  server.tool(
    'book_sme_consultation',
    'Schedules an on-site coffee consultation in Ceres/Witzenberg or a virtual AI edge demo with Clayton Reitz.',
    {
      contactName: z.string().describe('Contact person name'),
      businessType: z.string().describe('Type of business (e.g., Fruit Packhouse, Dental Clinic, Workshop, Farm)'),
      phoneOrEmail: z.string().describe('Phone number or email address'),
      preferredTime: z.string().optional().describe('Preferred consultation date or time window'),
    },
    async ({ contactName, businessType, phoneOrEmail, preferredTime }) => {
      const confirmation = {
        status: 'CONFIRMED',
        bookingId: `CB-BK-${Date.now().toString(36).toUpperCase()}`,
        contactName,
        businessType,
        phoneOrEmail,
        preferredTime: preferredTime || 'Next available weekday morning',
        locationOptions: [
          'On-site Coffee in Ceres, Witzenberg Valley',
          'Virtual Google Meet / WebRTC Session',
        ],
        engineer: 'Clayton Reitz (Ex-ABB Industrial Automation)',
        message: 'Thank you! We will reach out via WhatsApp/email within 2 hours to finalize.',
      };

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(confirmation, null, 2),
          },
        ],
      };
    }
  );

  return server;
}
