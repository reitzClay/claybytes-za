import { FOUNDER_PROFILE, TIMELINE_MILESTONES, type TimelineMilestone } from '../data/timeline';

export interface CliboResponse {
  lines: Array<{ text: string; tone: 'cmd' | 'ok' | 'ai' | 'warn' }>;
  jumpToId?: string;
  openDrawerId?: string;
  openClassic?: boolean;
  clear?: boolean;
}

const VITE_CLIBO_API_URL = import.meta.env.VITE_CLIBO_API_URL as string | undefined;

export function getZoneNarration(milestone: TimelineMilestone): string {
  return `[${milestone.era}] ${milestone.title}: ${milestone.subtitle}`;
}

export async function executeCliboCommand(
  rawInput: string,
  activeMilestone: TimelineMilestone,
  onStreamToken?: (chunk: string) => void
): Promise<CliboResponse> {
  const input = rawInput.trim();
  const cmd = input.toLowerCase();

  if (!cmd) {
    return { lines: [] };
  }

  if (cmd === 'clear' || cmd === 'cls') {
    return { lines: [], clear: true };
  }

  if (cmd === 'help' || cmd === '?') {
    return {
      lines: [
        { text: 'Runway commands: bootcamp | 2026 | corporate | uni | clibo | stack | classic | 2027 | clear', tone: 'ai' },
        { text: 'Tip: Scroll, swipe, or press W/↑ to fly forward along the -Z sky-runway.', tone: 'ok' },
      ],
    };
  }

  if (cmd === 'bootcamp' || cmd === '2026 dec' || cmd === 'dec' || cmd === 'apply') {
    return {
      jumpToId: '2026-dec-bootcamp',
      openDrawerId: '2026-dec-bootcamp',
      lines: [
        { text: 'Warping to Z = -295 // ClayBytes 1-Month Bootcamp Finale...', tone: 'ok' },
        { text: 'Week 1: Git, GitHub Pages, custom domains, HTML/CSS & AI-integrated IDE.', tone: 'ai' },
        { text: 'Weeks 2–4: MS Teams/Slack sprints, branches, PRs + Clibo Android bonus track.', tone: 'ai' },
      ],
    };
  }

  if (cmd === '2026' || cmd === 'clibo' || cmd === 'ai' || cmd === 'prodin') {
    return {
      jumpToId: '2026-clibo',
      lines: [
        { text: 'Warping to Z = -240 // 2026 Agentic AI & Clibo Lab...', tone: 'ok' },
        { text: 'Prodin Spring AI + MCP "Rosetta Stone" & Clibo AI (Flutter overlay + Java 21 / Spring Boot 4).', tone: 'ai' },
      ],
    };
  }

  if (
    cmd === 'corporate' ||
    cmd === 'tower' ||
    cmd === 'towers' ||
    cmd === '33f' ||
    cmd === '2022' ||
    cmd === '2024' ||
    cmd === 'belastingdienst' ||
    cmd === 'abb' ||
    cmd === 'dictu'
  ) {
    return {
      jumpToId: '2022-corporate',
      lines: [
        { text: 'Warping to Z = -165 // European Enterprise & Public Sector...', tone: 'ok' },
        { text: 'ABB E-Mobility, Omnia Retail, Gardsign.nl, Belastingdienst, Detransparantebroker & DICTU.', tone: 'ai' },
      ],
    };
  }

  if (cmd === '2018' || cmd === '2021' || cmd === 'agricon' || cmd === 'v1') {
    return {
      jumpToId: '2018-prototyping',
      lines: [
        { text: 'Warping to Z = -96 // 2018–2021 ClayBytes v1 & Prototyping...', tone: 'ok' },
        { text: 'AWS OpenVidu WebRTC conferencing + Agricon drone IoT telemetry (Node-RED/MQTT).', tone: 'ai' },
      ],
    };
  }

  if (cmd === '2013' || cmd === 'santam' || cmd === 'mhg' || cmd === 'foundations') {
    return {
      jumpToId: '2013-foundations',
      lines: [
        { text: 'Warping to Z = -48 // 2013–2017 SA Enterprise Foundations...', tone: 'ok' },
        { text: 'Santam (Java/Guidewire, C# CRM365) & Metropolitan Health (IBM MQ, IIB v8, WebSphere).', tone: 'ai' },
      ],
    };
  }

  if (cmd === 'uni' || cmd === '2012' || cmd === 'uwc' || cmd === 'spawn') {
    return {
      jumpToId: '2012-uni',
      lines: [
        { text: 'Warping to Z = 0 // 2012 University Doors & Western Cape Gov...', tone: 'ok' },
        { text: 'UWC BA Social Science + PGDIT Software Engineering & Oracle SQL 10g.', tone: 'ai' },
      ],
    };
  }

  if (cmd === 'stack' || cmd === 'skills') {
    return {
      lines: [
        {
          text: 'Core Stack: Java 8–21 (Virtual Threads), Spring Boot/AI/Batch, MCP, Quarkus, TypeScript, Angular, Flutter, Docker/K8s/OpenShift.',
          tone: 'ok',
        },
        { text: `Current era (${activeMilestone.era}): ${activeMilestone.techStack.join(' • ')}`, tone: 'ai' },
      ],
    };
  }

  if (cmd === '2027' || cmd === 'horizon' || cmd === 'future') {
    return {
      jumpToId: 'horizon-2027',
      lines: [
        { text: 'Approaching Growing Horizon Gate (2027 JAN...)...', tone: 'ok' },
        {
          text: `src/data/timeline.ts drives the whole highway—currently ${TIMELINE_MILESTONES.length} eras mapped. Adding 2027 Jan extends the road automatically.`,
          tone: 'ai',
        },
      ],
    };
  }

  if (cmd === 'classic' || cmd === 'cv' || cmd === 'resume') {
    return {
      openClassic: true,
      lines: [{ text: 'Opening Classic 2D Timeline & Recruiter CV view...', tone: 'ok' }],
    };
  }

  if (cmd === 'contact' || cmd === 'whatsapp' || cmd === 'email') {
    return {
      lines: [
        { text: `WhatsApp / Phone: ${FOUNDER_PROFILE.whatsappNumber}`, tone: 'ok' },
        { text: `Email: ${FOUNDER_PROFILE.primaryEmail} | ${FOUNDER_PROFILE.legalName} (CIPC ${FOUNDER_PROFILE.cipcReg})`, tone: 'ai' },
      ],
    };
  }

  // Optional live `clibobe` SSE hook when VITE_CLIBO_API_URL is configured
  if (VITE_CLIBO_API_URL) {
    try {
      const response = await fetch(`${VITE_CLIBO_API_URL}/chat/stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: input,
          context: {
            era: activeMilestone.era,
            zone: activeMilestone.title,
            founder: FOUNDER_PROFILE.founder,
          },
        }),
      });
      if (response.ok && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullText = '';
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          fullText += chunk;
          onStreamToken?.(chunk);
        }
        if (fullText.trim()) {
          return { lines: [{ text: fullText.trim(), tone: 'ai' }] };
        }
      }
    } catch {
      // Fall back gracefully to local co-pilot guidance
    }
  }

  return {
    lines: [
      {
        text: `No direct route for "${input}". Try: bootcamp, 2026, corporate, uni, clibo, stack, 2027, or classic.`,
        tone: 'warn',
      },
    ],
  };
}
