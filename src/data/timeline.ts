export type StructureType =
  | 'university'
  | 'foundations'
  | 'prototyping'
  | 'corporate'
  | 'clibo'
  | 'bootcamp';

export interface CaseStudyItem {
  org: string;
  role: string;
  period: string;
  location: string;
  impact: string;
  stack: string[];
}

export interface BootcampWeek {
  week: string;
  title: string;
  outcomes: string[];
}

export interface TimelineMilestone {
  id: string;
  z: number;
  era: string;
  shortLabel: string;
  terminalPath: string;
  badge: string;
  title: string;
  subtitle: string;
  summary: string;
  accentHex: string;
  accentInt: number;
  sunElevationDeg: number;
  sunColorHex: number;
  structureType: StructureType;
  techStack: string[];
  highlights: string[];
  caseStudies?: CaseStudyItem[];
  bootcampWeeks?: BootcampWeek[];
  ctaLabel: string;
  ctaType: 'drawer' | 'whatsapp' | 'jump';
  ctaTargetId?: string;
}

export const FOUNDER_PROFILE = {
  brand: 'ClayBytes',
  legalName: 'ClayBytes (Pty) Ltd',
  domain: 'claybytes.co.za',
  founder: 'Clayton Reitz',
  role: 'Senior Software Engineer & Fractional CTO',
  experienceYears: '15+ years (since June 2012)',
  location: 'Ceres, 6835 / Western Cape, South Africa',
  whatsappNumber: '(+27) 79 141 5159',
  whatsappUrl:
    'https://wa.me/27791415159?text=Hi%20Clayton%2C%20I%20just%20flew%20through%20the%20ClayBytes%203D%20Runway%20and%20would%20like%20to%20connect.',
  bootcampWhatsappUrl:
    'https://wa.me/27791415159?text=Hi%20Clayton%2C%20I%20want%20to%20join%20the%201-Month%20ClayBytes%20Bootcamp%20(Dec%202026).',
  emails: ['info@claybytes.co.za'],
  primaryEmail: 'info@claybytes.co.za',
  cipcReg: '2026/960006/07',
  bbbee: 'Level 1 Contributor (135% Procurement Recognition, 100% Black Owned)',
  cliboPlayStoreUrl:
    'https://appdistribution.firebase.google.com/testerapps/1:277710406862:android:1ee59fd110def5f237bc9f/releases/6dl4ukp7aqvt0',
};

/**
 * Single source of truth for the Linear Chronological Sky-Runway.
 * Adding a new milestone (e.g. `2027-jan` at z = -340) automatically extends
 * the 3D road, spawns its architectural landmark, updates the Scrubber,
 * and pushes the Growing Horizon Gate further down -Z.
 */
export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: '2012-uni',
    z: 0,
    era: '2012–2013',
    shortLabel: '2012',
    terminalPath: '2012-university-doors',
    badge: 'SPAWN GATE // 2012–2013 ROOTS',
    title: 'University Doors & Early Gov',
    subtitle: 'UWC (BA Social Science + PGDIT) & Western Cape Gov',
    summary:
      'Where human psychology meets systems engineering: BA Social Science & Postgraduate Diploma in IT at UWC, paired with first production Oracle SQL & Web Forms work at Western Cape Government.',
    accentHex: '#f59e0b',
    accentInt: 0xf59e0b,
    sunElevationDeg: 10,
    sunColorHex: 0xff9d4d,
    structureType: 'university',
    techStack: ['Oracle SQL 10g', 'Oracle Web Forms', 'Java Foundations', 'Systems Analysis', 'UX Psychology'],
    highlights: [
      'BA Social Science & Psychology — University of the Western Cape (2012)',
      'PGDIT in Software Engineering — University of the Western Cape (2013)',
      'Western Cape Gov (Dept. of the Premier) — Oracle SQL 10g & Web Forms CMS',
    ],
    caseStudies: [
      {
        org: 'University of the Western Cape (UWC)',
        role: 'BA Social Science + PGDIT Software Engineering',
        period: '2012 – 2013',
        location: 'Cape Town, South Africa',
        impact:
          'Combined human-centric behavioral foundations with formal software engineering—shaping how I mentor developers and lead product teams today.',
        stack: ['Software Engineering', 'Database Design', 'Social Science & Psychology'],
      },
      {
        org: 'Western Cape Government (Dept. of the Premier)',
        role: 'Software Developer',
        period: 'Jun 2012 – Dec 2012',
        location: 'Cape Town, South Africa',
        impact:
          'Maintained public-sector Oracle Web Forms CMS applications and Oracle SQL 10g administration.',
        stack: ['Oracle SQL 10g', 'Oracle Web Forms', 'CMS Administration'],
      },
    ],
    ctaLabel: 'Inspect 2012 Roots',
    ctaType: 'drawer',
  },
  {
    id: '2013-foundations',
    z: -48,
    era: '2013–2017',
    shortLabel: '2013–17',
    terminalPath: '2013-2017-enterprise-sa',
    badge: 'MILESTONE 02 // 2013–2017 SA ENTERPRISE',
    title: 'Enterprise Foundations',
    subtitle: 'Santam Insurance & Metropolitan Health Group',
    summary:
      'Hardened high-volume financial & healthcare backbones: Java/Guidewire mainframe modernization and C#/.NET CRM365 at Santam, plus IBM MQ & IIB v8 messaging at Metropolitan Health.',
    accentHex: '#fb923c',
    accentInt: 0xfb923c,
    sunElevationDeg: 18,
    sunColorHex: 0xffb86b,
    structureType: 'foundations',
    techStack: ['Java 8', 'Guidewire PolicyCenter', 'C# / ASP.NET', 'CRM365', 'IBM MQ / IIB v8', 'WebSphere'],
    highlights: [
      'Santam Financial Insurance: Java/Guidewire PolicyCenter modernization + C# CRM365',
      'Metropolitan Health Group (via i1Solutions): High-throughput healthcare ESB integration',
      'Certified IBM MQ V8 Solution Design & Dynamics CRM Specialist',
    ],
    caseStudies: [
      {
        org: 'Santam Financial Insurance Ltd.',
        role: 'Software & CRM365 Integration Developer',
        period: 'Feb 2013 – Dec 2015',
        location: 'Cape Town, South Africa',
        impact:
          'Delivered full-lifecycle engineering across CRM365 (C#, ASP.NET, SQL Server) and Java/Guidewire PolicyCenter mainframe modernization.',
        stack: ['Java', 'Guidewire PolicyCenter', 'C# .NET', 'SQL Server', 'CRM365'],
      },
      {
        org: 'Metropolitan Health Group (i1Solutions)',
        role: 'Senior Java Integration Engineer',
        period: 'Jan 2016 – Sep 2017',
        location: 'Cape Town, South Africa',
        impact:
          'Engineered fault-tolerant healthcare claims messaging pipelines across IBM MQ, IBM Integration Bus v8, and WebSphere.',
        stack: ['Java 8', 'IBM MQ', 'IIB v8', 'WebSphere', 'Enterprise Integration'],
      },
    ],
    ctaLabel: 'View SA Case Studies',
    ctaType: 'drawer',
  },
  {
    id: '2018-prototyping',
    z: -96,
    era: '2018–2021',
    shortLabel: '2018–21',
    terminalPath: '2018-2021-claybytes-v1',
    badge: 'MILESTONE 03 // 2018–2021 PROTOTYPING',
    title: 'ClayBytes v1 & IoT Prototyping',
    subtitle: 'AWS WebRTC Conferencing & Agricon Drone Telemetry',
    summary:
      'Launched independent consultancy ClayBytes.co.za: engineered an AWS OpenVidu WebRTC video conferencing platform and Node-RED IoT telemetry reference architectures for agricultural drones.',
    accentHex: '#22d3ee',
    accentInt: 0x22d3ee,
    sunElevationDeg: 26,
    sunColorHex: 0xffe4c4,
    structureType: 'prototyping',
    techStack: ['AWS', 'OpenVidu WebRTC', 'OpenVPN', 'Node-RED', 'MQTT', 'IoT Telemetry'],
    highlights: [
      'Real-time WebRTC video collaboration platform hosted on AWS with OpenVPN security',
      'Agricon agricultural drone IoT telemetry & field prototyping with Node-RED & MQTT',
      'Bridged Ceres rural agricultural tech with cloud-native architecture',
    ],
    caseStudies: [
      {
        org: 'ClayBytes.co.za / Client: Agricon',
        role: 'Full-Stack Engineer & Technology Advisor',
        period: '2018 – 2021',
        location: 'Ceres & Cape Town, South Africa',
        impact:
          'Built production WebRTC video conferencing on AWS (OpenVidu) and architected live drone telemetry ingestion pipelines.',
        stack: ['AWS', 'OpenVidu', 'WebRTC', 'Node-RED', 'MQTT', 'OpenVPN'],
      },
    ],
    ctaLabel: 'Explore Prototyping',
    ctaType: 'drawer',
  },
  {
    id: '2022-corporate',
    z: -165,
    era: '2022–2025',
    shortLabel: '2022–25',
    terminalPath: '2022-2025-corporate-33f',
    badge: 'MILESTONE 04 // EUROPEAN ENTERPRISE & PUBLIC SECTOR',
    title: 'European Enterprise & Public Sector',
    subtitle: 'ABB • Omnia • Gardsign • Belastingdienst • DICTU',
    summary:
      'High-compliance engineering across the Netherlands: EV charging R&D at ABB, Angular 14 rewrites at Omnia, Quarkus/K8s at Gardsign, Dutch Tax Authority OpenShift systems, and DICTU Spring Batch.',
    accentHex: '#38bdf8',
    accentInt: 0x38bdf8,
    sunElevationDeg: 35,
    sunColorHex: 0xfff2e3,
    structureType: 'corporate',
    techStack: [
      'Java 17/21',
      'Spring Boot / Batch / Security',
      'Quarkus & K8s',
      'OpenShift & Tekton',
      'Angular 14 + Storybook',
      'TypeScript / C++ HMI',
      'Oracle PL/SQL & Testcontainers',
    ],
    highlights: [
      'ABB E-Mobility: EV charger R&D, TypeScript HMI + C++/Java embedded SDKs',
      'Omnia Retail & Gardsign.nl: AngularJS → Angular 14 + Storybook; PHP → Java 17 Quarkus on K8s',
      'Belastingdienst (Dutch Tax Authority): Java 17, Spring Security, OpenShift & Tekton CI/CD',
      'Detransparantebroker.nl & DICTU (TCS): Spring Batch "Jaarnota", Oracle PL/SQL & Testcontainers',
    ],
    caseStudies: [
      {
        org: 'DICTU (via TCS / AAme Flex Solutions)',
        role: 'Senior Java Engineer',
        period: 'Aug 2025 – Nov 2025',
        location: 'The Hague, Netherlands',
        impact:
          'Modernized DICTU’s mission-critical "Jaarnota" annual statement pipeline using Spring Batch (Java 17/21), Oracle PL/SQL, and Testcontainers.',
        stack: ['Java 17/21', 'Spring Batch', 'Oracle PL/SQL', 'Testcontainers'],
      },
      {
        org: 'Detransparantebroker.nl (Eonics B.V.)',
        role: 'Senior Full-Stack Java Engineer',
        period: 'Oct 2024 – Dec 2024',
        location: 'The Hague, Netherlands',
        impact:
          'Delivered backend and full-stack features for a high-traffic broker platform with PostgreSQL and Docker Testcontainers.',
        stack: ['Java 17', 'Spring Boot', 'PostgreSQL', 'Testcontainers'],
      },
      {
        org: 'Belastingdienst (Dutch Tax Authority via Outtask)',
        role: 'Senior Full-Stack Java Engineer',
        period: 'Nov 2023 – Oct 2024',
        location: 'Apeldoorn, Netherlands',
        impact:
          'Engineered secure, high-compliance catalog services in Java 17, Spring Security, Red Hat OpenShift, and Tekton CI/CD.',
        stack: ['Java 17', 'Spring Security', 'OpenShift', 'Tekton'],
      },
      {
        org: 'ABB E-Mobility • Omnia Retail • Gardsign.nl (Weird B.V.)',
        role: 'Senior Java & Frontend Engineer',
        period: 'Dec 2021 – Oct 2023',
        location: 'Hilversum, Netherlands',
        impact:
          'Built EV charger HMI (TypeScript/C++/Java SDK), modernized Omnia Retail to Angular 14 + Storybook, and migrated Gardsign from PHP to Java 17 Quarkus on Kubernetes.',
        stack: ['TypeScript', 'C++', 'Angular 14', 'Storybook', 'Java 17', 'Quarkus', 'Kubernetes'],
      },
    ],
    ctaLabel: 'Inspect 33F Case Studies',
    ctaType: 'drawer',
  },
  {
    id: '2026-clibo',
    z: -240,
    era: '2026',
    shortLabel: '2026 AI',
    terminalPath: '2026-agentic-ai-clibo',
    badge: 'MILESTONE 05 // 2026 AGENTIC AI & CLIBO LAB',
    title: 'Agentic AI & Clibo AI Lab',
    subtitle: 'Prodin "Rosetta Stone" MCP + Clibo Floating Android Overlay',
    summary:
      'Frontline Agentic AI execution: advised Prodin’s Product Board on Spring AI & MCP "Rosetta Stone" BBj modernization, and shipped Clibo AI—a floating Android overlay backed by Java 21 virtual threads.',
    accentHex: '#a855f7',
    accentInt: 0xa855f7,
    sunElevationDeg: 14,
    sunColorHex: 0xffb38a,
    structureType: 'clibo',
    techStack: ['Spring AI', 'Model Context Protocol (MCP)', 'Java 21 Virtual Threads', 'Spring Boot 4', 'Flutter Overlay', 'Gemini / Claude / OpenAI / Ollama'],
    highlights: [
      'Prodin B.V. Product Board: Spring AI + MCP "Rosetta Stone" legacy BBj translation & MFS Flutter/Dart integration',
      'Clibo AI Companion (Play Store Testing): Zero-context-switching floating overlay for Android',
      'Multi-provider LLM Gateway: Java 21 virtual threads routing Gemini, Claude, OpenAI & local Ollama',
    ],
    caseStudies: [
      {
        org: 'Clibo AI Companion (ClayBytes Flagship App)',
        role: 'Creator & Principal Architect',
        period: '2026 – Present',
        location: 'Google Play / Firebase App Distribution',
        impact:
          'Floating system overlay assistant (`nl.claybytes.clibo`) with multimodal screen analysis, encrypted local storage, and Java 21 / Spring Boot 4 virtual-thread multi-LLM routing.',
        stack: ['Flutter Overlay', 'Android', 'Java 21', 'Spring Boot 4', 'Gemini', 'Claude', 'OpenAI', 'Ollama'],
      },
      {
        org: 'Prodin B.V.',
        role: 'Senior Software Engineer & Product Board AI Advisor',
        period: 'Mar 2026 – May 2026',
        location: 'Hilversum, Netherlands',
        impact:
          'Directed Agentic AI strategy on the Product Board ("Rosetta Stone" Spring AI + MCP BBj modernization) and engineered Flutter/Dart MFS mobile DTOs.',
        stack: ['Spring AI', 'MCP', 'Flutter / Dart', 'REST APIs', 'BBj Legacy Modernization'],
      },
    ],
    ctaLabel: 'Inspect Clibo & AI Lab',
    ctaType: 'drawer',
  },
  {
    id: '2026-dec-bootcamp',
    z: -295,
    era: '2026 DEC',
    shortLabel: '2026 DEC',
    terminalPath: '2026-dec-bootcamp-finale',
    badge: 'THE FINALE HUB // PRIMARY ROI FOCUS',
    title: 'ClayBytes 1-Month Bootcamp',
    subtitle: 'AI-Integrated IDE Mastery • Backed by 15+ Yrs Senior Discipline',
    summary:
      'END OF TIMELINE — START YOURS. Solving the crisis where junior developers are disappearing while empowering business owners to own their web & mobile presence (~R500 / ~€25).',
    accentHex: '#10b981',
    accentInt: 0x10b981,
    sunElevationDeg: 7,
    sunColorHex: 0xff7b54,
    structureType: 'bootcamp',
    techStack: ['Git & Branching', 'GitHub Pages & Custom Domains', 'HTML / CSS', 'AI-Integrated IDE', 'MS Teams / Slack Sprints', 'Android / Clibo Track'],
    highlights: [
      'Mission: Solve the disappearing junior developer gap & give business owners full digital ownership',
      'Week 1: Git basics, branching, GitHub Pages, custom domains, HTML/CSS & AI IDE auto-build-on-push',
      'Weeks 2–4: Daily shipping in a simulated remote team (MS Teams/Slack standups, branches, PRs)',
      'Bonus Track: Mobile/Android release path illustrated live via Clibo AI on Play Store testing',
    ],
    bootcampWeeks: [
      {
        week: 'Week 1',
        title: 'Foundations, Domains & AI-Integrated IDE',
        outcomes: [
          'Git fundamentals, commits, branching & conflict resolution',
          'GitHub Pages hosting + buying & configuring your own custom domain',
          'HTML & CSS essentials for clean, responsive layouts',
          'Setting up an AI-integrated IDE with automatic build-on-push pipelines',
        ],
      },
      {
        week: 'Weeks 2–4',
        title: 'Simulated Remote Team Sprints & Live Shipping',
        outcomes: [
          'Daily building & shipping inside a real simulated remote engineering team',
          'MS Teams / Slack standups, feature branches, Pull Requests & senior code reviews',
          'Guided by 15+ years of European & South African production discipline',
          'Optional Small Business Web Launch track (~R500 / ~€25) shipping real sites',
        ],
      },
      {
        week: 'Bonus Track',
        title: 'Mobile & Android Path via Clibo AI',
        outcomes: [
          'Walk through real-world Android app packaging, Firebase / Play Store closed testing',
          'See how Clibo AI Companion bridges Flutter overlays with Java 21 backends',
        ],
      },
    ],
    ctaLabel: 'Open Week 1–4 Syllabus',
    ctaType: 'drawer',
  },
];

export const RUNWAY_STEP_Z = 48;
export const HORIZON_GATE_Z =
  TIMELINE_MILESTONES[TIMELINE_MILESTONES.length - 1].z - 48;

export interface BuildingFloor {
  id: string;
  floorNumber: number;
  title: string;
  client: string;
  org: string;
  shortName: string;
  logoUrl?: string;
  location: string;
  period: string;
  role: string;
  headline: string;
  thanksNote: string;
  accentHex: string;
  deliverables: string[];
  skillsLearned: string[];
  stack: string[];
}

export const CORPORATE_FLOORS: BuildingFloor[] = [
  {
    id: 'dictu',
    floorNumber: 5,
    title: 'DICTU (via TCS / AAme)',
    client: 'DICTU / Dutch Ministry of Economic Affairs',
    org: 'DICTU',
    shortName: 'DICTU',
    logoUrl: '/assets/DICTU.png',
    location: 'The Hague, Netherlands',
    period: 'Aug 2025 – Nov 2025',
    role: 'Senior Java Engineer',
    headline: 'Modernized mission-critical "Jaarnota" annual statement batch processing pipeline.',
    thanksNote: 'Grateful for the opportunity to work alongside high-caliber DICTU & TCS engineers on Dutch public sector batch infrastructure.',
    accentHex: '#38bdf8',
    deliverables: [
      'Engineered high-throughput Spring Batch (Java 17/21) pipelines for government annual statement calculations',
      'Optimized Oracle PL/SQL stored procedures and database queries for low-latency batch runs',
      'Configured Docker Testcontainers for robust local integration testing',
    ],
    skillsLearned: ['Spring Batch 5', 'Java 21', 'Oracle PL/SQL', 'Testcontainers'],
    stack: ['Java 21', 'Spring Batch', 'Oracle PL/SQL', 'Testcontainers', 'JUnit 5'],
  },
  {
    id: 'broker',
    floorNumber: 4,
    title: 'Detransparantebroker.nl (Eonics B.V.)',
    client: 'Detransparantebroker.nl',
    org: 'Detransparantebroker',
    shortName: 'Broker',
    logoUrl: '/assets/eonics.png',
    location: 'The Hague, Netherlands',
    period: 'Oct 2024 – Dec 2024',
    role: 'Senior Full-Stack Java Engineer',
    headline: 'Full-stack financial brokerage features and backend microservices.',
    thanksNote: 'Deep appreciation to the Eonics team for creative freedom across backend services and database optimizations.',
    accentHex: '#22d3ee',
    deliverables: [
      'Delivered Java 17 / Spring Boot backend microservices and PostgreSQL integrations',
      'Maintained high test coverage with Docker Testcontainers and Mockito',
    ],
    skillsLearned: ['Financial Domain Rules', 'PostgreSQL Optimization', 'Spring Boot 3'],
    stack: ['Java 17', 'Spring Boot', 'PostgreSQL', 'Docker', 'Testcontainers'],
  },
  {
    id: 'belastingdienst',
    floorNumber: 3,
    title: 'Belastingdienst (Outtask)',
    client: 'Belastingdienst / Dutch Tax Authority',
    org: 'Belastingdienst',
    shortName: 'Tax',
    logoUrl: '/assets/belastingDienst.png',
    location: 'Apeldoorn, Netherlands',
    period: 'Nov 2023 – Oct 2024',
    role: 'Senior Full-Stack Java Engineer',
    headline: 'High-security, high-compliance catalog services on Red Hat OpenShift.',
    thanksNote: 'Special thanks to the Outtask & Belastingdienst team for great collaboration in a regulated government cloud environment.',
    accentHex: '#a855f7',
    deliverables: [
      'Built catalog microservices using Java 17 and Spring Security on Red Hat OpenShift',
      'Automated deployment pipelines with Tekton CI/CD and Helm charts',
    ],
    skillsLearned: ['Red Hat OpenShift', 'Tekton CI/CD', 'Government Security Compliance'],
    stack: ['Java 17', 'Spring Security', 'OpenShift', 'Tekton', 'Helm'],
  },
  {
    id: 'abb',
    floorNumber: 2,
    title: 'ABB E-Mobility • Omnia • Gardsign',
    client: 'ABB E-Mobility / Weird B.V.',
    org: 'ABB E-Mobility',
    shortName: 'ABB',
    logoUrl: '/assets/ABB.png',
    location: 'Hilversum, Netherlands',
    period: 'Dec 2021 – Oct 2023',
    role: 'Senior Java & Frontend Engineer',
    headline: 'EV Charger HMI, Omnia Angular 14 modernization & Gardsign Quarkus migration.',
    thanksNote: 'Massive thank you to Weird B.V., ABB, Omnia, and Gardsign teams for two incredible years of innovation.',
    accentHex: '#f59e0b',
    deliverables: [
      'Engineered TypeScript/C++/Java HMI interfaces for ABB E-Mobility EV fast-charging stations',
      'Modernized Omnia Retail from legacy AngularJS to Angular 14 with Storybook UI components',
      'Migrated Gardsign.nl backend from PHP to Java 17 Quarkus running on Kubernetes',
    ],
    skillsLearned: ['Quarkus Microservices', 'Angular 14', 'C++ HMI Integration', 'Kubernetes'],
    stack: ['Java 17', 'Quarkus', 'TypeScript', 'Angular 14', 'Storybook', 'Kubernetes'],
  },
];

export interface WallPlaque {
  id: string;
  title?: string;
}

export interface FloatingBook {
  id: string;
  title?: string;
}

export interface StoryChapter {
  id: string;
  title?: string;
  subtitle?: string;
  era?: string;
  year?: string;
  buildingName?: string;
  splineT?: number;
  colorHex?: string;
  plaques?: WallPlaque[];
  books?: FloatingBook[];
}

export const STORY_CHAPTERS: StoryChapter[] = [];
