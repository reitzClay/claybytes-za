# ClayBytes v3 — AI Context & System Briefing

> **Purpose**: Copy and paste this briefing into ChatGPT, Claude, or any LLM to give them immediate, precise context about ClayBytes v3, its architecture, and its business value for traditional businesses relying on WhatsApp and phone communications.

---

## 1. Company & Founder Overview
- **Company Name**: ClayBytes (Pty) Ltd (CIPC: 2026/960006/07, B-BBEE Level 1 Contributor).
- **Founder & Principal Engineer**: Clayton Reitz.
- **Background**: 15+ years of senior enterprise engineering and ex-ABB industrial automation experience. Expert in heavy industrial SCADA, PLC automation, backend cloud architecture, and edge-native AI.
- **Location**: Witzenberg Municipality, Western Cape, South Africa.

## 2. Core Product Vision & Mission
ClayBytes v3 bridges the gap between physical industrial machinery/traditional business communications and intelligent edge AI.

Many local businesses (fruit packhouses, cold-storage facilities, dental practices, workshops, and SMEs) rely heavily on phone calls and WhatsApp for customer communication. However, they frequently miss leads during peak hours, lunch breaks, or out in the field/orchards.

ClayBytes v3 solves this by providing **Clibo AI**—a real-time voice and chat assistant that acts as an intelligent 24/7 receptionist.

## 3. How the Voice & Chat Interface Helps Traditional Businesses
1. **Never Miss a Lead**: When phone lines are busy or staff are away from the desk, Clibo answers inbound voice and chat inquiries instantly.
2. **Instant WhatsApp Integration (MCP Tools)**: During the conversation, Clibo can immediately dispatch company brochures, voice notes, pricing, or booking links directly to the customer's phone via the WhatsApp Business API (`+27 79 141 5159`).
3. **Automated Intake & Booking**: Handles appointment scheduling for dental practices, service bookings for workshops, and temperature/telemetry queries for agricultural packhouses.
4. **Bilingual Support**: Fluent in English and Afrikaans, making it a natural fit for the South African market.

## 4. Technical Architecture
- **Frontend**: High-trust, enterprise-grade React SPA paired with LiveKit's official Embed Popup Widget (`embed-popup.js`).
- **Edge Backend**: Cloudflare Workers (TypeScript / Hono) deployed at Cape Town (CPT) and Johannesburg (JNB) edge nodes for sub-10ms latency.
- **AI & Real-Time Media**: LiveKit WebRTC SFU powered by advanced voice models (Gemini Live) with voice activity detection and interruption handling.
- **Model Context Protocol (MCP)**: Custom MCP server exposing tools (`send_company_whatsapp`, `send_company_voicenote`, `get_coldstorage_telemetry`, `book_sme_consultation`) over HTTP/SSE.
- **CRM Lead Capture**: Secure lead logging on Cloudflare D1/KV for seamless WhatsApp business follow-ups.

## 5. Target Markets
- **Agricultural & Packhouse Ops**: Controlled Atmosphere (CA) cold-room telemetry, ethylene monitoring, and harvest dispatch.
- **Healthcare & Dental**: Patient appointment scheduling and POPIA-compliant intake.
- **SMEs & MKBs**: Lunch-hour lead capture and customer support automation for businesses that rely on phone and WhatsApp communication.
