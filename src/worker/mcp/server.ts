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
    'Dispatches ClayBytes company profile, industrial automation services, and Witzenberg booking link to a visitor via WhatsApp Business API.',
    {
      toPhone: z.string().describe('Target recipient phone number in international or local format (e.g. 0821234567 or +27821234567)'),
      recipientName: z.string().optional().describe('Recipient first name or title'),
      customNote: z.string().optional().describe('Optional custom message or note from Clibo'),
    },
    async ({ toPhone, recipientName, customNote }) => {
      const result = await sendCompanyWhatsApp(
        { toPhone, recipientName, customNote },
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
