# ClayBytes v3 — Vertical AI Platform & Clibo Interactive Proof-of-Concept

Implement the complete ClayBytes v3 platform tailored for South African deskless businesses (Agri/Packhouses in Witzenberg, Mechanics/Workshops, and Dental/Healthcare practices), featuring an interactive Clibo Live Test-Drive widget, MCP spreadsheet & document lookups, WhatsApp automation, and local CPT/JNB edge routing.

## User Review Required

> [!IMPORTANT]
> **Vertical Roleplay Mode & MCP Integration:** The embedded Clibo widget will feature 3 clickable starter chips (Agri/Packhouse intake, Workshop parts quote, Dental POPIA booking) and a live WhatsApp preview card showing instant quote/booking/PDF generation.

> [!TIP]
> **ZAR & Local Edge Positioning:** Highlighting B-BBEE Level 1 status, Witzenberg/Western Cape roots, POPIA compliance, and sub-400ms South African edge latency.

## Open Questions

- Would you like any specific custom CSV sample data populated into the MCP tools for the initial demo?

## Proposed Changes

### Worker & MCP Backend (`src/worker/`)
- Enhance MCP server tools (`src/worker/mcp/server.ts`) for Agri/Packhouse intake SOPs, Workshop parts CSV pricing, and Dental POPIA patient intake.
- Update WhatsApp dispatch (`src/worker/tools/whatsapp.ts`) and LLM prompt instructions (`src/worker/prompt.ts`).

### Frontend Landing Page & Clibo Widget (`src/client/`)
- **[NEW] Landing Page Hero & Sections:**
  - Above the Fold: "Live Test Drive" Hero with pulsing mic, trust bar (B-BBEE Level 1, Witzenberg, POPIA-Ready).
  - The Core Promise: "Keep Your Spreadsheets. Ditch the Missed Calls."
  - Interactive Industry Tabs: Agri & Packhouses, Workshops & Field Ops, Dental & Healthcare (3-step visual flows).
  - Why Local Beats Global: ZAR pricing, CPT/JNB edge, POPIA, 15+ years engineering.
  - Simple 3-Step Rollout: Once-off setup, 7-day go-live, custom enterprise scale.
  - Direct Conversion Footer: 15-min audit booking & click-to-WhatsApp.
- **[NEW] Clibo Live Interactive Widget:**
  - Vertical Roleplay Mode with 3 starter chips.
  - Live status indicator (Listening… / Reading CSV via MCP… / Speaking…).
  - Simulated WhatsApp Preview Card.
  - Quiet-office fallback toggle ("Type instead").

## Verification Plan

### Automated Tests
- Build verification via `npm run build` and local development via `npx wrangler dev`.

### Manual Verification
- Test interactive Clibo widget voice & text roleplay modes across Agri, Workshop, and Dental scenarios.
- Verify simulated WhatsApp preview cards and MCP spreadsheet responses.
