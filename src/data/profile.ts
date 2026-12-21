export type Locale = "en" | "it";
export type EvidenceCategory = "build" | "break" | "operate" | "lead";

export interface EvidenceItem {
  id: string;
  category: EvidenceCategory;
  eyebrow: string;
  title: string;
  summary: string;
  tags: string[];
  href?: string;
  featured?: boolean;
}

export interface Experience {
  organization: string;
  role: string;
  period: string;
  location?: string;
  logo?: string;
  logoAlt?: string;
  summary: string;
  details?: string[];
  relatedProject?: {
    name: string;
    summary: string;
    href: string;
  };
}

export interface Credential {
  title: string;
  issuer: string;
  year: string;
  summary: string;
  preview: string;
  pdf: string;
}

export interface SkillGroup {
  title: string;
  summary: string;
  skills: string[];
}

export interface VisualEvidence {
  id: string;
  kind: "interface" | "diagram" | "certificate" | "photo";
  title: string;
  alt: string;
  src?: string;
  available: boolean;
}

export interface ExternalProfile {
  id: "github" | "htb" | "linkedin";
  title: string;
  handle: string;
  summary: string;
  href: string;
}

export interface Project {
  id: string;
  number: string;
  status: string;
  title: string;
  role: string;
  summary: string;
  detail: string;
  stack: string[];
  outcome?: string;
  limitation?: string;
  href: string;
  featured?: boolean;
}

/** A project on the home page and, in full, on the projects page. */
export interface PortfolioProject {
  id: string;
  title: string;
  context: string;
  summary: string;
  story: string[];
  stack: string[];
  href: string;
  /** What happens, in order, when the project is used. */
  flow?: { title: string; steps: Array<{ title: string; text: string }> };
}

export interface ProfileContent {
  locale: Locale;
  meta: {
    homeTitle: string;
    homeDescription: string;
    cvTitle: string;
    cvDescription: string;
  };
  nav: {
    home: string;
    notes: string;
    cv: string;
    projects: string;
    contact: string;
    cvShort: string;
    contactShort: string;
    theme: string;
  };
  blog: {
    indexTitle: string;
    indexIntro: string;
    morePosts: string;
    readPost: string;
    references: string;
    backToBlog: string;
    homeTitle: string;
    viewAll: string;
  };
  hero: {
    kicker: string;
    title: string;
    introduction: string;
    availability: string;
    primaryAction: string;
    cvAction: string;
  };
  landing: {
    photoAlt: string;
    projectsTitle: string;
    projectAction: string;
    projects: PortfolioProject[];
    underLoad: { label: string; title: string; text: string; drawingAlt: string };
    work: { title: string; text: string };
    library: { title: string; intro: string; action: string };
    aboutTitle: string;
    hire: {
      action: string;
      title: string;
      text: string;
      touchHint: string;
      vatLabel: string;
      pause: string;
      play: string;
      services: Array<{ scene: "build" | "test" | "scan"; title: string; text: string }>;
    };
    contactTitle: string;
  };
  projectsPage: { metaTitle: string; metaDescription: string; intro: string };
  home: {
    proofKicker: string;
    proofTitle: string;
    proofIntro: string;
    projectKicker: string;
    projectTitle: string;
    projectIntro: string;
    architectureTitle: string;
    architectureIntro: string;
    interfaceCaption: string;
    homelabKicker: string;
    homelabTitle: string;
    homelabIntro: string;
    journeyKicker: string;
    journeyTitle: string;
    journeyIntro: string;
    credentialKicker: string;
    credentialTitle: string;
    writingKicker: string;
    writingTitle: string;
    writingIntro: string;
    notesTitle: string;
    writeupsTitle: string;
    profilesKicker: string;
    profilesTitle: string;
    profilesIntro: string;
    profileAction: string;
    viewAll: string;
    noEntries: string;
    close: string;
    openCertificate: string;
    downloadCertificate: string;
  };
  explorerLabels: Record<EvidenceCategory | "categories" | "tags", string>;
  evidence: EvidenceItem[];
  projects: Project[];
  externalProfiles: ExternalProfile[];
  credential: Credential;
  visualEvidence: VisualEvidence[];
  cv: {
    eyebrow: string;
    title: string;
    intro: string;
    location: string;
    print: string;
    profileTitle: string;
    profile: string;
    profilePrint: string;
    portraitAlt: string;
    languagesTitle: string;
    security: {
      introduction: string;
      highlights: string[];
      practice: string;
      printSummary: string;
    };
    projectPrintSummaries: Record<string, string>;
    workSummaries: Record<string, string>;
    practiceTitle: string;
    credentialPdfLabel: string;
    credentialHtbLabel: string;
    credentialWriteupsLabel: string;
    educationTitle: string;
    projectsTitle: string;
    leadershipTitle: string;
    skillsTitle: string;
    skillsToolsLabel: string;
    skillsContext: string;
    contactTitle: string;
    privacyConsent: string;
    evidenceTitle: string;
    evidenceIntro: string;
    projectLabels: {
      contribution: string;
      evidence: string;
    };
  };
  education: Experience[];
  leadership: Experience[];
  skillGroups: SkillGroup[];
  languages: Array<{ name: string; level: string }>;
}

const links = {
  toro: "https://github.com/Proibito04/toro",
  ctfHammer: "https://github.com/CTFHammer",
  malware: "https://github.com/Proibito04/project_malware",
  aquaSecure: "https://github.com/Proibito04/AquaSecure",
  github: "https://github.com/Proibito04",
  htb: "https://app.hackthebox.com/users/1960494",
  linkedin: "https://www.linkedin.com/in/edoardo-balzano-7bbb64190/",
};

const sharedVisualEvidence: VisualEvidence[] = [
  {
    id: "ctf-hammer-interface",
    kind: "interface",
    title: "CTF Hammer interface",
    alt: "CTF Hammer traffic view showing classified HTTP request and response conversations",
    src: "/media/ctf-hammer-interface.webp",
    available: true,
  },
  {
    id: "ctf-hammer-architecture",
    kind: "diagram",
    title: "CTF Hammer architecture",
    alt: "Responsive architecture diagram for CTF Hammer",
    available: true,
  },
  {
    id: "homelab",
    kind: "diagram",
    title: "Sanitized homelab topology",
    alt: "Sanitized topology showing private access paths to a Raspberry Pi Docker host",
    available: true,
  },
  {
    id: "cyberchallenge-certificate",
    kind: "certificate",
    title: "CyberChallenge.IT finalist certificate",
    alt: "CyberChallenge.IT 2024 finalist certificate issued to Edoardo Balzano",
    src: "/media/cyberchallenge-certificate.webp",
    available: true,
  },
  {
    id: "portrait",
    kind: "photo",
    title: "Portrait",
    alt: "",
    available: false,
  },
  {
    id: "workspace",
    kind: "photo",
    title: "Workspace and homelab",
    alt: "",
    available: false,
  },
];

export const profiles: Record<Locale, ProfileContent> = {
  en: {
    locale: "en",
    meta: {
      homeTitle: "Edoardo Balzano, cybersecurity engineer in Turin",
      homeDescription:
        "Cybersecurity engineer in Turin. I build Linux and Docker infrastructure, test its security and write analysis tools. MSc student at Politecnico di Torino.",
      cvTitle: "CV: cybersecurity and infrastructure",
      cvDescription:
        "CV of Edoardo Balzano: MSc Cybersecurity at Politecnico di Torino, infrastructure and security projects, CyberChallenge.IT 2024 finalist.",
    },
    nav: {
      home: "Home",
      notes: "Notes",
      cv: "About & CV",
      projects: "Projects",
      contact: "Work with me",
      cvShort: "CV",
      contactShort: "Contact",
      theme: "Switch color theme",
    },
    blog: {
      indexTitle: "Project journal",
      indexIntro: "Notes from my work in security engineering, with the code and references behind each project.",
      morePosts: "Project notes",
      readPost: "Read article",
      references: "References",
      backToBlog: "Back to the blog",
      homeTitle: "From the blog",
      viewAll: "All articles",
    },
    hero: {
      kicker: "Cybersecurity engineer",
      title: "I build systems and put them to the test.",
      introduction:
        "I’m a cybersecurity master’s student at Politecnico di Torino. In my lab, I work with Linux, networks and containers to learn how to protect the services I run.",
      availability: "Turin, Italy",
      primaryAction: "Explore my work",
      cvAction: "Read my CV",
    },
    landing: {
      photoAlt: "A long stone arcade in low sun, its arches receding above a row of dark green shutters",
      projectsTitle: "Projects",
      projectAction: "About the project",
      projects: [
        {
          id: "toro",
          title: "Toro",
          context: "Personal assistant, in development",
          summary:
            "I built an assistant that I host myself. It connects the messages I receive to my notes, reminders and code.",
          story: [
            "Work reaches me in chats, while my notes, reminders and code live somewhere else. Toro connects the two, and it runs on a machine I control.",
            "I use it from a private Telegram bot, and other tools can connect to it through a REST API or MCP. I’m also building a native Android app with a reminders widget.",
            "Toro reads personal data, so by default it only listens on the machine it runs on. An assistant connected over MCP can propose an action, but it can’t approve one.",
          ],
          stack: ["TypeScript", "Fastify", "SQLite", "MCP", "Telegram", "CalDAV", "Kotlin", "Jetpack Compose"],
          href: links.toro,
          flow: {
            title: "From a message to a reply",
            steps: [
              { title: "A message arrives", text: "Someone reports a bug in a project’s WhatsApp group." },
              { title: "Toro flags it", text: "It alerts me on Telegram and suggests a coding task." },
              { title: "I decide", text: "I edit the request, start the work and follow it." },
              { title: "I reply", text: "I review the draft before it goes to the sender." },
            ],
          },
        },
        {
          id: "ctf-hammer",
          title: "CTF Hammer",
          context: "Bachelor’s thesis",
          summary:
            "I built a single interface for capturing and reviewing network traffic in Attack/Defense competitions.",
          story: [
            "During CyberChallenge practice, I wanted to follow an HTTP conversation without moving back and forth between capture files. CTF Hammer collects the captures, rebuilds the conversations with tshark and shows them in one web interface.",
            "Under heavy traffic, transferring the captures over SSH used the same network the team needed for its services. I kept the prototype out of the national final for that reason.",
          ],
          stack: ["Flask", "SvelteKit", "tshark", "MongoDB", "RabbitMQ", "Celery", "Docker Compose"],
          href: links.ctfHammer,
        },
        {
          id: "malware-analyzer",
          title: "HTA & JAR analyzer",
          context: "Security tooling",
          summary:
            "I wrote a Python tool that inspects HTA and JAR files and shows which rule led to each finding.",
          story: [
            "An HTML application and a Java archive have very different structures. I wanted to ask the same questions of both: what did the tool find, and which rule led to its assessment?",
            "Feature extraction is separate from classification, so I can check the evidence before I read the result. An assessment from a language model is optional and stays apart from the rules.",
          ],
          stack: ["Python", "BeautifulSoup", "javap"],
          href: links.malware,
        },
        {
          id: "aquasecure",
          title: "AquaSecure",
          context: "Team coursework, Istanbul",
          summary:
            "With my team at Sabancı University, I studied network isolation in a simulated water treatment plant.",
          story: [
            "My team at Sabancı University built a simulation of a water treatment plant. We wanted to know which parts of the plant a web application could reach.",
            "We separated the services with Docker networks, then followed a request from the web interface to an unauthorized Modbus command. Everything ran in the simulated environment.",
          ],
          stack: ["Docker", "Modbus", "SQL injection", "SSRF"],
          href: links.aquaSecure,
        },
      ],
      underLoad: {
        label: "Under load",
        title: "Why I left CTF Hammer out of the final",
        text:
          "In practice, I could review competition traffic on a single screen. But under heavy load, transferring the data risked saturating the network link of the machine we had to defend. I left the prototype out of the final.",
        drawingAlt:
          "Drawing of a masonry arch loaded on one side. The line of thrust bends until it touches the edges of the stone.",
      },
      work: {
        title: "What I do",
        text:
          "I build software and security infrastructure with IMHTP and Produce. I’m also working on my thesis with Inria as part of my MSc in Cybersecurity.",
      },
      library: {
        title: "What I’m learning",
        intro: "Concepts I write down as I study them, in the language I wrote them in.",
        action: "All notes",
      },
      aboutTitle: "About me",
      hire: {
        action: "Work with me",
        title: "Got a system to protect? Email me.",
        text:
          "I work as a freelancer on infrastructure, applications and custom tools. Tell me what you run and what worries you, and we’ll start from there.",
        touchHint: "Tap or drag the arcade",
        vatLabel: "Italian VAT no.",
        pause: "Pause animation",
        play: "Play animation",
        services: [
          {
            scene: "build",
            title: "I build",
            text: "Linux and Docker infrastructure with isolated networks, private access, and services exposed only where they need to be.",
          },
          {
            scene: "test",
            title: "I test",
            text: "With your authorization, I check how far an outside request can get. Then I explain what to fix, starting with the most serious risk.",
          },
          {
            scene: "scan",
            title: "I analyze",
            text: "Custom tools, in Python and on the web, for reading network traffic and inspecting suspicious files.",
          },
        ],
      },
      contactTitle: "Open to projects and security engineering roles",
    },
    projectsPage: {
      metaTitle: "Security and software projects",
      metaDescription:
        "Projects by Edoardo Balzano: Toro, a self-hosted personal assistant, CTF Hammer, an HTA and JAR analyzer, and AquaSecure.",
      intro: "The problem each project started from, how I approached it, and the code.",
    },
    home: {
      proofKicker: "Evidence, not adjectives",
      proofTitle: "Four ways I approach systems",
      proofIntro:
        "Each claim below points to a project, a lab, or an experience. Select a lens—or read every item with JavaScript disabled.",
      projectKicker: "Selected work",
      projectTitle: "Security work with systems underneath it",
      projectIntro:
        "The flagship began as a practical response to Attack/Defense CTF friction. The supporting projects extend that work into malware analysis and OT/ICS exposure.",
      architectureTitle: "One workflow, explicit boundaries",
      architectureIntro:
        "A site-native redraw of the thesis architecture: capture, queue, analysis, storage, and live presentation are separated so slow work does not block the operator.",
      interfaceCaption:
        "Authentic CTF Hammer capture from the thesis: HTTP conversations classified during a CyberChallenge simulation.",
      homelabKicker: "Operate",
      homelabTitle: "A small lab, treated like infrastructure",
      homelabIntro:
        "A sanitized view of the Raspberry Pi 5 Docker host. Public and private access paths stay separate; domains, addresses, and ports are intentionally omitted.",
      journeyKicker: "International experience",
      journeyTitle: "Turin → Istanbul",
      journeyIntro:
        "The 2025/26 Sabancı exchange adds independence, English communication, and cross-cultural teamwork to the technical work—including the AquaSecure coursework project.",
      credentialKicker: "Verified credential",
      credentialTitle: "CyberChallenge.IT Finalist — 8th Edition, 2024",
      writingKicker: "Field notes",
      writingTitle: "Learning in public",
      writingIntro:
        "Notes capture concepts as I study them; writeups document the reasoning behind practical HTB work. Entries remain in their original language.",
      notesTitle: "Recent notes",
      writeupsTitle: "Recent HTB writeups",
      profilesKicker: "External profiles",
      profilesTitle: "Code, practice, and professional context",
      profilesIntro:
        "Explore the repositories behind the projects, my hands-on security activity, and my professional profile.",
      profileAction: "Open profile",
      viewAll: "View all",
      noEntries: "No public entries yet.",
      close: "Close",
      openCertificate: "Open certificate preview",
      downloadCertificate: "Download original PDF",
    },
    explorerLabels: {
      categories: "Evidence categories",
      tags: "Technologies and skills",
      build: "Build",
      break: "Break",
      operate: "Operate",
      lead: "Lead",
    },
    evidence: [
      {
        id: "build-ctf-hammer",
        category: "build",
        eyebrow: "BSc thesis · Flagship",
        title: "CTF Hammer",
        summary:
          "A unified workflow for capturing, parsing, and reviewing Attack/Defense CTF traffic without stitching together the operator experience by hand.",
        tags: ["Flask", "SvelteKit", "tshark", "Celery", "Docker Compose"],
        href: links.ctfHammer,
        featured: true,
      },
      {
        id: "build-malware",
        category: "build",
        eyebrow: "Security tooling",
        title: "HTA & JAR analyzer",
        summary:
          "A modular Python pipeline for feature extraction, heuristic classification, LLM-assisted assessment, CLI use, and functional tests.",
        tags: ["Python", "Static analysis", "Testing"],
        href: links.malware,
      },
      {
        id: "build-aqua",
        category: "build",
        eyebrow: "Sabancı coursework · Team",
        title: "AquaSecure",
        summary:
          "A simulated water-treatment SCADA environment used to explore Docker isolation and an SQLi → SSRF → unauthorized Modbus write chain.",
        tags: ["OT / ICS exposure", "Docker networks", "Modbus"],
        href: links.aquaSecure,
      },
      {
        id: "break-cyberchallenge",
        category: "break",
        eyebrow: "National training program",
        title: "CyberChallenge.IT Finalist",
        summary:
          "Represented the University of Turin in the 8th edition after hands-on web, binary, crypto, network, and Attack/Defense training.",
        tags: ["Finalist 2024", "A/D CTF", "Team practice"],
      },
      {
        id: "break-htb",
        category: "break",
        eyebrow: "Continuous practice",
        title: "Hack The Box",
        summary:
          "Machine and challenge work used to turn reconnaissance, exploitation, and post-exploitation into a repeatable written process.",
        tags: ["Web", "Linux", "Active Directory"],
        href: links.htb,
      },
      {
        id: "break-writeups",
        category: "break",
        eyebrow: "Reasoning trail",
        title: "Writeups",
        summary:
          "Technical records of attack paths, including assumptions, failed branches, evidence, and remediation context.",
        tags: ["Documentation", "Reproducibility", "Reflection"],
        href: "/writeups",
      },
      {
        id: "operate-homelab",
        category: "operate",
        eyebrow: "Self-hosted lab",
        title: "Raspberry Pi 5 Docker host",
        summary:
          "A compact environment for containerized services, private access, controlled exposure, upgrades, and troubleshooting.",
        tags: ["Docker", "Tailscale", "Cloudflare Tunnel"],
      },
      {
        id: "operate-affine",
        category: "operate",
        eyebrow: "Operated service",
        title: "AFFiNE",
        summary:
          "A real containerized workload for practicing deployment, persistence, access paths, service upkeep, and recovery thinking.",
        tags: ["Self-hosting", "Containers", "Maintenance"],
      },
      {
        id: "operate-ai",
        category: "operate",
        eyebrow: "Exploration",
        title: "Self-hosted AI workloads",
        summary:
          "OpenClaw is an exploration area for understanding the boundaries and resource demands of local AI workloads—not a claimed production service.",
        tags: ["OpenClaw", "Resource isolation", "Learning"],
      },
      {
        id: "lead-muma",
        category: "lead",
        eyebrow: "Front-of-House Manager",
        title: "Il MuMa",
        summary:
          "Coordinated reservations, suppliers, cash, inventory, team flow, guest experience, and stewardship of an 80+ label wine cellar.",
        tags: ["Ownership", "Composure", "Communication"],
      },
      {
        id: "lead-erasmus",
        category: "lead",
        eyebrow: "2025/26 exchange",
        title: "Sabancı University",
        summary:
          "Independent study in Istanbul, technical collaboration in English, and adaptation to a new academic and cultural environment.",
        tags: ["International teamwork", "English", "Adaptability"],
      },
      {
        id: "lead-cantinella",
        category: "lead",
        eyebrow: "Front of house",
        title: "Osteria La Cantinella",
        summary:
          "Built the reliability, pace, and clear communication needed to keep guest-facing operations moving under pressure.",
        tags: ["Reliability", "Service", "Teamwork"],
      },
    ],
    projects: [
      {
        id: "ctf-hammer",
        number: "01",
        status: "Flagship · BSc thesis",
        title: "CTF Hammer",
        role: "Individual project",
        summary:
          "A unified A/D CTF traffic-analysis workflow using tshark, async workers and a live web interface.",
        detail:
          "CTF Hammer collects PCAP traffic from vulnerable hosts, parses conversations with tshark, classifies useful patterns, and streams results into a web interface. Async workers keep analysis away from the operator path; SSH/SCP and Docker Compose connect the pieces.",
        stack: [
          "Flask",
          "Svelte / SvelteKit",
          "tshark",
          "MongoDB",
          "RabbitMQ / Celery",
          "WebSockets",
          "SSH / SCP",
          "Docker Compose",
        ],
        outcome:
          "Tested during CyberChallenge simulations to review traffic and identify attack patterns in a unified interface.",
        limitation:
          "Under heavy traffic, SSH/SCP connections degraded and risked saturating the vulbox network path. The prototype was therefore not used in the national final; throttling and resource controls informed the next iteration.",
        href: links.ctfHammer,
        featured: true,
      },
      {
        id: "malware-analyzer",
        number: "02",
        status: "Supporting security project",
        title: "Smart HTA & JAR analyzer",
        role: "Python tooling",
        summary:
          "A Python analyzer for HTA/JAR feature extraction, explainable heuristics and model-assisted context.",
        detail:
          "A modular pipeline extracts features from HTA and JAR files, applies explainable heuristic rules, and can ask language models for a second assessment. CLI entry points and functional tests make each stage inspectable.",
        stack: ["Python", "BeautifulSoup", "javap", "Heuristics", "LLM APIs", "Tests"],
        href: links.malware,
      },
      {
        id: "aquasecure",
        number: "03",
        status: "Sabancı coursework · Collaboration",
        title: "AquaSecure",
        role: "Academic team project",
        summary:
          "A simulated water-treatment SCADA security exercise with Docker isolation and an SQLi → SSRF → Modbus write chain.",
        detail:
          "The team isolated services with Docker networks and modeled an attack chain from SQL injection to SSRF and an unauthorized Modbus write. It demonstrates applying security concepts to an OT/ICS-shaped environment—not professional industrial-security expertise.",
        stack: ["Docker networks", "SCADA simulation", "SQL injection", "SSRF", "Modbus"],
        href: links.aquaSecure,
      },
    ],
    externalProfiles: [
      {
        id: "github",
        title: "GitHub",
        handle: "@Proibito04",
        summary:
          "Source code for security tooling, infrastructure experiments, and selected academic projects.",
        href: links.github,
      },
      {
        id: "htb",
        title: "Hack The Box",
        handle: "Hands-on security practice",
        summary:
          "Machines and challenges used to develop repeatable reconnaissance, exploitation, and documentation habits.",
        href: links.htb,
      },
      {
        id: "linkedin",
        title: "LinkedIn",
        handle: "Edoardo Balzano",
        summary:
          "Education, international experience, technical direction, and professional background in one place.",
        href: links.linkedin,
      },
    ],
    credential: {
      title: "CyberChallenge.IT Finalist — 8th Edition, 2024",
      issuer: "Cybersecurity National Lab · University of Turin",
      year: "2024",
      summary:
        "Official certificate of participation as a finalist. No uncertain team placement is claimed.",
      preview: "/media/cyberchallenge-certificate.webp",
      pdf: "/media/cyberchallenge-2024-edoardo-balzano.pdf",
    },
    visualEvidence: sharedVisualEvidence,
    cv: {
      eyebrow: "Profile / CV",
      title: "Edoardo Balzano",
      intro:
        "Junior Security Engineer focused on Linux, containerized infrastructure and network security, with hands-on experience building security tooling, operating self-hosted services and analyzing attack traffic.",
      location: "Turin, Italy · MSc Cybersecurity at Politecnico di Torino",
      print: "Print / Save as PDF",
      profileTitle: "My path into cybersecurity",
      profile:
        "My curiosity about computer science began in middle school, when I taught myself to program. I went on to study Computer Science at the University of Turin, working alongside my studies to support myself. During university, I joined CyberChallenge.IT: that experience turned my curiosity about how systems work into a passion for cybersecurity. Today, I’m pursuing an MSc in Cybersecurity and continuing to learn through CTFs, security tooling, and running my own infrastructure.",
      profilePrint:
        "I taught myself to program in middle school, then studied Computer Science while working to support myself. At university, CyberChallenge.IT sparked my passion for cybersecurity. I now pursue that interest through my MSc, CTFs, and security projects.",
      portraitAlt: "Professional portrait of Edoardo Balzano",
      security: {
        introduction:
          "CyberChallenge.IT was the turning point in my path toward security. Attack/Defense practice connected my programming background with understanding vulnerable services and the traffic around them.",
        highlights: [
          "Participated as a finalist in the 8th edition of CyberChallenge.IT in 2024, representing the University of Turin after training in web, binary, cryptography, network, and Attack/Defense challenges.",
          "Used Attack/Defense simulations to explore network traffic and attack patterns, turning a practical analysis problem into my BSc thesis project, CTF Hammer.",
        ],
        practice:
          "I continue practicing on Hack The Box machines and challenges, developing reconnaissance, exploitation, and documentation habits. Technical writeups help me make that learning explicit and repeatable.",
        printSummary:
          "Finalist, CyberChallenge.IT 2024 (8th edition), University of Turin. Attack/Defense simulations shaped my CTF Hammer thesis. Continued practice through Hack The Box machines, challenges, and technical writeups.",
      },
      projectPrintSummaries: {
        "ctf-hammer": "Individual BSc thesis: a distributed Attack/Defense traffic-analysis tool using tshark, Flask, SvelteKit, MongoDB, RabbitMQ/Celery, and Docker Compose. Tested in CyberChallenge simulations; not used in the national final because traffic collection risked saturating the network.",
        "malware-analyzer": "Python pipeline for static HTA/JAR analysis, explainable heuristics, optional model-assisted assessment, CLI entry points, and functional tests.",
        aquasecure: "Academic team project at Sabancı: simulated SCADA security with Docker network isolation and an SQLi → SSRF → Modbus attack chain.",
      },
      workSummaries: {
        "Il MuMa": "Coordinated front-of-house service, the team, and daily operations.",
        "Osteria La Cantinella": "Guest service and coordination with the front-of-house team.",
      },
      educationTitle: "Education & international experience",
      projectsTitle: "Selected security projects",
      practiceTitle: "CyberChallenge & CTF practice",
      credentialPdfLabel: "Certificate PDF",
      credentialHtbLabel: "Hack The Box",
      credentialWriteupsLabel: "Technical writeups",
      languagesTitle: "Languages",
      leadershipTitle: "Additional work experience",
      skillsTitle: "Technical skills",
      skillsToolsLabel: "Tools",
      skillsContext:
        "Current direction: container, infrastructure and network security. Evidence comes from self-hosted Linux services, Docker networking, traffic analysis and security tooling.",
      contactTitle: "Contact",
      privacyConsent:
        "I consent to the processing of my personal data in accordance with Regulation (EU) 2016/679 (GDPR) and applicable law.",
      evidenceTitle: "Evidence map",
      evidenceIntro:
        "Skills are useful only when they connect to work. This map shows where each focus area is visible.",
      projectLabels: {
        contribution: "What it demonstrates",
        evidence: "Evidence",
      },
    },
    education: [
      {
        organization: "Politecnico di Torino",
        role: "MSc Cybersecurity",
        period: "Current",
        location: "Turin, Italy",
        logo: "/media/polito-logo.png",
        logoAlt: "Politecnico di Torino logo",
        summary:
          "Advanced study in cybersecurity with a direction toward infrastructure, container and network security.",
      },
      {
        organization: "Sabancı University",
        role: "Erasmus exchange",
        period: "One academic year · 2025/26",
        location: "Istanbul, Türkiye",
        logo: "/media/sabanci-logo.jpg",
        logoAlt: "Sabancı University logo",
        summary:
          "One-year international study experience demonstrating independence, adaptability, English communication, and cross-cultural teamwork. Coursework included OT/ICS security and the AquaSecure collaborative project.",
      },
      {
        organization: "University of Turin",
        role: "BSc Computer Science",
        period: "Completed 2024",
        location: "Turin, Italy",
        logo: "/media/unito-logo.svg",
        logoAlt: "University of Turin logo",
        summary:
          "Foundations in networks, operating systems, software development, and security. Thesis project: CTF Hammer.",
        relatedProject: {
          name: "CyberChallenge.IT Finalist · 8th Edition, 2024",
          summary:
            "Represented the University of Turin after hands-on training in web, binary, crypto, network and Attack/Defense security challenges.",
          href: "/media/cyberchallenge-2024-edoardo-balzano.pdf",
        },
      },
    ],
    leadership: [
      {
        organization: "Il MuMa",
        role: "Front-of-House Manager",
        period: "Approx. 2024–2026",
        summary:
          "Managed supplier orders, reservations, phone management, cash responsibility, linen inventory, team coordination, guest experience, and an 80+ label wine cellar.",
        details: ["Ownership", "Composure under pressure", "Reliable communication"],
      },
      {
        organization: "Osteria La Cantinella",
        role: "Server / Front of house",
        period: "Approx. Sep 2022–2024",
        summary:
          "Delivered attentive guest service in a fast-moving environment while coordinating clearly with the wider team.",
        details: ["Reliability", "Service judgment", "Team coordination"],
      },
    ],
    skillGroups: [
      {
        title: "Infrastructure & container operations",
        summary:
          "Linux-based Docker environments, service isolation, homelab operation, and controlled access.",
        skills: [
          "Linux",
          "Docker",
          "Docker Compose",
          "Docker networks",
          "Tailscale",
          "Cloudflare Tunnel",
        ],
      },
      {
        title: "Security analysis & automation",
        summary:
          "Python security tooling and application/network-traffic analysis demonstrated through CTF Hammer, malware analysis, and HTB.",
        skills: [
          "Python",
          "tshark",
          "Traffic analysis",
          "Static analysis",
          "Testing",
        ],
      },
      {
        title: "Web & distributed systems",
        summary:
          "Connecting interfaces, APIs, workers, databases, and queues in end-to-end security projects.",
        skills: [
          "Flask",
          "TypeScript / Svelte",
          "MongoDB",
          "RabbitMQ / Celery",
          "WebSockets",
        ],
      },
    ],
    languages: [
      { name: "Italian", level: "Native" },
      { name: "English", level: "C1" },
      { name: "French", level: "Currently learning" },
    ],
  },
  it: {
    locale: "it",
    meta: {
      homeTitle: "Edoardo Balzano, cybersecurity engineer a Torino",
      homeDescription:
        "Cybersecurity engineer a Torino. Costruisco infrastrutture Linux e Docker, ne verifico la sicurezza e sviluppo strumenti di analisi. Studio al Politecnico.",
      cvTitle: "CV: cybersecurity e infrastrutture",
      cvDescription:
        "CV di Edoardo Balzano: magistrale in Cybersecurity al Politecnico di Torino, progetti di infrastrutture e sicurezza, finalista CyberChallenge.IT 2024.",
    },
    nav: {
      home: "Home",
      notes: "Note",
      cv: "Profilo e CV",
      projects: "Progetti",
      contact: "Lavora con me",
      cvShort: "CV",
      contactShort: "Contatti",
      theme: "Cambia tema colore",
    },
    blog: {
      indexTitle: "Diario dei progetti",
      indexIntro: "Appunti dal mio lavoro nella sicurezza informatica, con il codice e i riferimenti di ogni progetto.",
      morePosts: "Appunti sui progetti",
      readPost: "Leggi l’articolo",
      references: "Riferimenti",
      backToBlog: "Torna al blog",
      homeTitle: "Dal blog",
      viewAll: "Tutti gli articoli",
    },
    hero: {
      kicker: "Cybersecurity engineer",
      title: "Costruisco sistemi e li metto alla prova.",
      introduction:
        "Studio Cybersecurity al Politecnico di Torino. Nel mio laboratorio uso Linux, reti e container per capire come proteggere i servizi che gestisco.",
      availability: "Torino, Italia",
      primaryAction: "Esplora i progetti",
      cvAction: "Leggi il CV",
    },
    landing: {
      photoAlt: "Un lungo portico in pietra nella luce radente, con gli archi in fuga sopra una fila di serrande verde scuro",
      projectsTitle: "Progetti",
      projectAction: "Scopri il progetto",
      projects: [
        {
          id: "toro",
          title: "Toro",
          context: "Assistente personale, in sviluppo",
          summary:
            "Ho costruito un assistente che ospito da me. Collega i messaggi che ricevo a note, promemoria e codice.",
          story: [
            "Il lavoro mi arriva in chat, mentre note, promemoria e codice stanno altrove. Toro collega le due parti e gira su una macchina che controllo io.",
            "Lo uso da un bot Telegram privato, e altri strumenti possono collegarsi tramite API REST o MCP. Sto sviluppando anche un’app Android nativa con un widget per i promemoria.",
            "Toro legge dati personali, quindi di base ascolta solo sulla macchina su cui gira. Un assistente collegato via MCP può proporre un’azione, ma non può approvarla.",
          ],
          stack: ["TypeScript", "Fastify", "SQLite", "MCP", "Telegram", "CalDAV", "Kotlin", "Jetpack Compose"],
          href: links.toro,
          flow: {
            title: "Dal messaggio alla risposta",
            steps: [
              { title: "Arriva un messaggio", text: "Qualcuno segnala un problema nel gruppo WhatsApp di un progetto." },
              { title: "Toro lo nota", text: "Mi avvisa su Telegram e propone un’attività sul codice." },
              { title: "Decido io", text: "Correggo la richiesta, avvio il lavoro e lo seguo." },
              { title: "Rispondo", text: "Rileggo la bozza prima che arrivi a chi ha scritto." },
            ],
          },
        },
        {
          id: "ctf-hammer",
          title: "CTF Hammer",
          context: "Tesi triennale",
          summary:
            "Ho riunito in una sola interfaccia la raccolta e l’analisi del traffico di rete nelle gare Attack/Defense.",
          story: [
            "Durante gli allenamenti di CyberChallenge volevo seguire una conversazione HTTP senza passare da un file di cattura all’altro. CTF Hammer raccoglie le catture, ricostruisce le conversazioni con tshark e le mostra in un’unica interfaccia web.",
            "Con il traffico intenso, trasferire le catture via SSH occupava la stessa rete che serviva alla squadra per i suoi servizi. Per questo ho tenuto il prototipo fuori dalla finale nazionale.",
          ],
          stack: ["Flask", "SvelteKit", "tshark", "MongoDB", "RabbitMQ", "Celery", "Docker Compose"],
          href: links.ctfHammer,
        },
        {
          id: "malware-analyzer",
          title: "Analizzatore HTA e JAR",
          context: "Strumenti di sicurezza",
          summary:
            "Ho scritto in Python uno strumento che esamina file HTA e JAR e mostra quale regola ha portato a ogni risultato.",
          story: [
            "Un’applicazione HTML e un archivio Java hanno strutture molto diverse. Volevo fare a entrambi le stesse domande: cosa ha trovato lo strumento, e quale regola ha portato al risultato?",
            "L’estrazione degli indizi è separata dalla classificazione, così posso controllarli prima di leggere il giudizio. La valutazione di un modello linguistico è facoltativa e resta distinta dalle regole.",
          ],
          stack: ["Python", "BeautifulSoup", "javap"],
          href: links.malware,
        },
        {
          id: "aquasecure",
          title: "AquaSecure",
          context: "Progetto di gruppo, Istanbul",
          summary:
            "Con il mio gruppo alla Sabancı University ho studiato l’isolamento di rete in un impianto simulato per il trattamento dell’acqua.",
          story: [
            "Con il mio gruppo alla Sabancı University ho costruito la simulazione di un impianto per il trattamento dell’acqua. Volevamo capire quali parti dell’impianto può raggiungere un’applicazione web.",
            "Abbiamo separato i servizi con reti Docker, poi abbiamo seguito una richiesta dall’interfaccia web fino a un comando Modbus non autorizzato. Tutto è avvenuto nell’ambiente simulato.",
          ],
          stack: ["Docker", "Modbus", "SQL injection", "SSRF"],
          href: links.aquaSecure,
        },
      ],
      underLoad: {
        label: "Sotto carico",
        title: "Perché non ho usato CTF Hammer in finale",
        text:
          "In simulazione riuscivo a leggere il traffico di gara in una sola schermata. Ma quando il traffico aumentava, trasferire i dati rischiava di saturare la rete della macchina che dovevamo difendere. In finale il prototipo è rimasto fuori.",
        drawingAlt:
          "Disegno di un arco in muratura caricato su un lato. La linea delle pressioni si piega fino a toccare i bordi della pietra.",
      },
      work: {
        title: "Cosa faccio",
        text:
          "Sviluppo software e progetto infrastrutture di sicurezza con IMHTP e Produce. Con Inria sto lavorando alla tesi per la laurea magistrale in Cybersecurity.",
      },
      library: {
        title: "Quello che imparo",
        intro: "I concetti che annoto mentre studio, nella lingua in cui li ho scritti.",
        action: "Tutte le note",
      },
      aboutTitle: "Chi sono",
      hire: {
        action: "Lavora con me",
        title: "Hai un sistema da proteggere? Scrivimi.",
        text:
          "Lavoro con partita IVA su infrastrutture, applicazioni e strumenti su misura. Raccontami cosa gestisci e cosa ti preoccupa, e partiamo da lì.",
        touchHint: "Tocca o trascina il portico",
        vatLabel: "P. IVA",
        pause: "Metti in pausa l’animazione",
        play: "Avvia l’animazione",
        services: [
          {
            scene: "build",
            title: "Costruisco",
            text: "Infrastrutture Linux e Docker con reti isolate, accessi privati e servizi esposti solo dove serve.",
          },
          {
            scene: "test",
            title: "Metto alla prova",
            text: "Con la tua autorizzazione, verifico fin dove può arrivare una richiesta dall’esterno. Poi ti spiego cosa correggere, partendo dal rischio più serio.",
          },
          {
            scene: "scan",
            title: "Analizzo",
            text: "Strumenti su misura, in Python e sul web, per leggere il traffico di rete ed esaminare file sospetti.",
          },
        ],
      },
      contactTitle: "Disponibile per progetti e ruoli di security engineering",
    },
    projectsPage: {
      metaTitle: "Progetti di sicurezza e software",
      metaDescription:
        "I progetti di Edoardo Balzano: Toro, un assistente personale self-hosted, CTF Hammer, un analizzatore di file HTA e JAR e AquaSecure.",
      intro: "Il problema da cui è partito ogni progetto, come l’ho affrontato e il codice.",
    },
    home: {
      proofKicker: "Evidenze, non aggettivi",
      proofTitle: "Quattro modi di affrontare i sistemi",
      proofIntro:
        "Ogni affermazione rimanda a un progetto, un laboratorio o un’esperienza. Scegli una prospettiva oppure leggi tutto con JavaScript disattivato.",
      projectKicker: "Progetti selezionati",
      projectTitle: "Sicurezza con sistemi concreti alla base",
      projectIntro:
        "Il progetto principale nasce da un problema operativo nelle CTF Attack/Defense. Gli altri lavori estendono l’esperienza all’analisi malware e all’esposizione OT/ICS.",
      architectureTitle: "Un solo flusso, confini espliciti",
      architectureIntro:
        "Ridisegno nativo dell’architettura della tesi: acquisizione, code, analisi, persistenza e visualizzazione live sono separate per non bloccare l’operatore.",
      interfaceCaption:
        "Cattura autentica di CTF Hammer dalla tesi: conversazioni HTTP classificate durante una simulazione CyberChallenge.",
      homelabKicker: "Operate",
      homelabTitle: "Un piccolo lab, trattato come infrastruttura",
      homelabIntro:
        "Vista anonimizzata dell’host Docker su Raspberry Pi 5. Gli accessi pubblici e privati restano separati; domini, indirizzi e porte sono volutamente omessi.",
      journeyKicker: "Esperienza internazionale",
      journeyTitle: "Torino → Istanbul",
      journeyIntro:
        "L’Erasmus 2025/26 a Sabancı aggiunge indipendenza, comunicazione in inglese e collaborazione interculturale—compreso il progetto accademico AquaSecure.",
      credentialKicker: "Credenziale verificata",
      credentialTitle: "Finalista CyberChallenge.IT — 8ª Edizione, 2024",
      writingKicker: "Appunti sul campo",
      writingTitle: "Imparare in pubblico",
      writingIntro:
        "Le note fissano i concetti studiati; i writeup documentano il ragionamento dietro la pratica su HTB. Ogni contenuto resta nella lingua originale.",
      notesTitle: "Note recenti",
      writeupsTitle: "Writeup HTB recenti",
      profilesKicker: "Profili esterni",
      profilesTitle: "Codice, pratica e percorso professionale",
      profilesIntro:
        "Esplora i repository dei progetti, la mia attività pratica in sicurezza e il profilo professionale.",
      profileAction: "Apri profilo",
      viewAll: "Vedi tutti",
      noEntries: "Nessun contenuto pubblico.",
      close: "Chiudi",
      openCertificate: "Apri anteprima attestato",
      downloadCertificate: "Scarica il PDF originale",
    },
    explorerLabels: {
      categories: "Categorie di competenze",
      tags: "Tecnologie e competenze",
      build: "Sviluppo",
      break: "Analisi di sicurezza",
      operate: "Gestione",
      lead: "Coordinamento",
    },
    evidence: [
      {
        id: "build-ctf-hammer-it",
        category: "build",
        eyebrow: "Tesi triennale · Progetto principale",
        title: "CTF Hammer",
        summary:
          "Un flusso unificato per acquisire, analizzare e leggere il traffico di una CTF Attack/Defense senza ricomporre manualmente l’esperienza operativa.",
        tags: ["Flask", "SvelteKit", "tshark", "Celery", "Docker Compose"],
        href: links.ctfHammer,
        featured: true,
      },
      {
        id: "build-malware-it",
        category: "build",
        eyebrow: "Tool di sicurezza",
        title: "Analizzatore HTA & JAR",
        summary:
          "Pipeline Python modulare per estrazione delle feature, classificazione euristica, valutazione assistita da LLM, uso CLI e test funzionali.",
        tags: ["Python", "Analisi statica", "Test"],
        href: links.malware,
      },
      {
        id: "build-aqua-it",
        category: "build",
        eyebrow: "Corso Sabancı · Team",
        title: "AquaSecure",
        summary:
          "Ambiente SCADA simulato per il trattamento dell’acqua, usato per studiare isolamento Docker e una catena SQLi → SSRF → scrittura Modbus non autorizzata.",
        tags: ["Esposizione OT / ICS", "Reti Docker", "Modbus"],
        href: links.aquaSecure,
      },
      {
        id: "break-cyberchallenge-it",
        category: "break",
        eyebrow: "Programma nazionale",
        title: "Finalista CyberChallenge.IT",
        summary:
          "Ho rappresentato l’Università di Torino nell’8ª edizione dopo attività pratiche web, binary, crypto, network e Attack/Defense.",
        tags: ["Finalista 2024", "A/D CTF", "Team practice"],
      },
      {
        id: "break-htb-it",
        category: "break",
        eyebrow: "Pratica continua",
        title: "Hack The Box",
        summary:
          "Macchine e challenge per trasformare ricognizione, exploit e post-exploitation in un processo scritto e ripetibile.",
        tags: ["Web", "Linux", "Active Directory"],
        href: links.htb,
      },
      {
        id: "break-writeups-it",
        category: "break",
        eyebrow: "Traccia del ragionamento",
        title: "Writeup",
        summary:
          "Documentazione tecnica di percorsi d’attacco, ipotesi, rami falliti, evidenze e contesto di mitigazione.",
        tags: ["Documentazione", "Riproducibilità", "Riflessione"],
        href: "/writeups",
      },
      {
        id: "operate-homelab-it",
        category: "operate",
        eyebrow: "Laboratorio self-hosted",
        title: "Host Docker Raspberry Pi 5",
        summary:
          "Ambiente compatto per servizi containerizzati, accessi privati, esposizione controllata, aggiornamenti e troubleshooting.",
        tags: ["Docker", "Tailscale", "Cloudflare Tunnel"],
      },
      {
        id: "operate-affine-it",
        category: "operate",
        eyebrow: "Servizio gestito",
        title: "AFFiNE",
        summary:
          "Un workload containerizzato reale per fare pratica con deploy, persistenza, percorsi d’accesso, manutenzione e ragionamento sul ripristino.",
        tags: ["Self-hosting", "Container", "Manutenzione"],
      },
      {
        id: "operate-ai-it",
        category: "operate",
        eyebrow: "Esplorazione",
        title: "Workload AI self-hosted",
        summary:
          "OpenClaw è un’area di esplorazione per capire confini e richieste di risorse dei workload AI locali, non un servizio dichiarato in produzione.",
        tags: ["OpenClaw", "Isolamento risorse", "Apprendimento"],
      },
      {
        id: "lead-muma-it",
        category: "lead",
        eyebrow: "Responsabile di sala",
        title: "Il MuMa",
        summary:
          "Ho coordinato prenotazioni, fornitori, cassa, inventario, flusso del team, esperienza ospite e una cantina da oltre 80 etichette.",
        tags: ["Responsabilità", "Lucidità", "Comunicazione"],
      },
      {
        id: "lead-erasmus-it",
        category: "lead",
        eyebrow: "Scambio 2025/26",
        title: "Sabancı University",
        summary:
          "Studio indipendente a Istanbul, collaborazione tecnica in inglese e adattamento a un nuovo ambiente accademico e culturale.",
        tags: ["Team internazionale", "Inglese", "Adattabilità"],
      },
      {
        id: "lead-cantinella-it",
        category: "lead",
        eyebrow: "Sala",
        title: "Osteria La Cantinella",
        summary:
          "Ho sviluppato affidabilità, ritmo e comunicazione chiara per sostenere operazioni rivolte al cliente anche sotto pressione.",
        tags: ["Affidabilità", "Servizio", "Teamwork"],
      },
    ],
    projects: [
      {
        id: "ctf-hammer-it",
        number: "01",
        status: "Progetto principale · Tesi triennale",
        title: "CTF Hammer",
        role: "Progetto individuale",
        summary:
          "Un flusso unificato per analizzare il traffico nelle CTF A/D con tshark, worker asincroni e un’interfaccia web live.",
        detail:
          "CTF Hammer raccoglie PCAP dagli host vulnerabili, ricostruisce le conversazioni con tshark, classifica pattern utili e invia i risultati in tempo reale all’interfaccia web. Worker asincroni separano l’analisi dal percorso dell’operatore; SSH/SCP e Docker Compose collegano i componenti.",
        stack: [
          "Flask",
          "Svelte / SvelteKit",
          "tshark",
          "MongoDB",
          "RabbitMQ / Celery",
          "WebSocket",
          "SSH / SCP",
          "Docker Compose",
        ],
        outcome:
          "Testato durante simulazioni CyberChallenge per analizzare il traffico e riconoscere pattern d’attacco in un’unica interfaccia.",
        limitation:
          "Con traffico elevato, le connessioni SSH/SCP degradavano e rischiavano di saturare il percorso di rete della vulbox. Il prototipo non è quindi stato usato nella finale nazionale; throttling e controllo delle risorse hanno guidato l’iterazione successiva.",
        href: links.ctfHammer,
        featured: true,
      },
      {
        id: "malware-analyzer-it",
        number: "02",
        status: "Progetto di sicurezza",
        title: "Smart HTA & JAR analyzer",
        role: "Tooling Python",
        summary:
          "Un analizzatore Python per estrarre feature da HTA/JAR, applicare euristiche spiegabili e aggiungere contesto assistito da modelli.",
        detail:
          "Una pipeline modulare estrae feature da file HTA e JAR, applica regole euristiche spiegabili e può richiedere una seconda valutazione a modelli linguistici. Comandi CLI e test funzionali rendono ogni passaggio ispezionabile.",
        stack: ["Python", "BeautifulSoup", "javap", "Euristiche", "API LLM", "Test"],
        href: links.malware,
      },
      {
        id: "aquasecure-it",
        number: "03",
        status: "Corso Sabancı · Collaborazione",
        title: "AquaSecure",
        role: "Progetto accademico di gruppo",
        summary:
          "Esercizio di sicurezza su uno SCADA simulato per il trattamento dell’acqua, con isolamento Docker e catena SQLi → SSRF → scrittura Modbus.",
        detail:
          "Il team ha isolato i servizi con reti Docker e modellato una catena da SQL injection a SSRF e scrittura Modbus non autorizzata. Dimostra l’applicazione di concetti di sicurezza in un contesto OT/ICS simulato, non esperienza professionale di sicurezza industriale.",
        stack: ["Reti Docker", "SCADA simulato", "SQL injection", "SSRF", "Modbus"],
        href: links.aquaSecure,
      },
    ],
    externalProfiles: [
      {
        id: "github",
        title: "GitHub",
        handle: "@Proibito04",
        summary:
          "Codice sorgente di strumenti di sicurezza, esperimenti infrastrutturali e progetti accademici selezionati.",
        href: links.github,
      },
      {
        id: "htb",
        title: "Hack The Box",
        handle: "Pratica tecnica in sicurezza",
        summary:
          "Macchine e challenge usate per sviluppare abitudini ripetibili di ricognizione, exploit e documentazione.",
        href: links.htb,
      },
      {
        id: "linkedin",
        title: "LinkedIn",
        handle: "Edoardo Balzano",
        summary:
          "Formazione, esperienza internazionale, direzione tecnica e percorso professionale in un unico spazio.",
        href: links.linkedin,
      },
    ],
    credential: {
      title: "Finalista CyberChallenge.IT — 8ª Edizione, 2024",
      issuer: "Cybersecurity National Lab · Università di Torino",
      year: "2024",
      summary:
        "Attestato ufficiale di partecipazione come finalista. Non viene indicato alcun piazzamento di squadra incerto.",
      preview: "/media/cyberchallenge-certificate.webp",
      pdf: "/media/cyberchallenge-2024-edoardo-balzano.pdf",
    },
    visualEvidence: sharedVisualEvidence,
    cv: {
      eyebrow: "Profilo / CV",
      title: "Edoardo Balzano",
      intro:
        "Junior Security Engineer focalizzato su Linux, infrastrutture containerizzate e sicurezza di rete, con esperienza pratica nello sviluppo di tooling, nella gestione di servizi self-hosted e nell’analisi del traffico d’attacco.",
      location: "Torino, Italia · Laurea magistrale in Cybersecurity al Politecnico di Torino",
      print: "Stampa / Salva come PDF",
      profileTitle: "Il mio percorso verso la cybersecurity",
      profile:
        "La mia curiosità per l’informatica è nata alle scuole medie, quando ho imparato a programmare da autodidatta. Ho poi scelto di studiare Informatica all’Università di Torino, lavorando durante gli studi per mantenermi. Durante l’università sono entrato in CyberChallenge.IT: quell’esperienza ha trasformato la curiosità per il funzionamento dei sistemi in una passione per la cybersecurity. Oggi frequento la magistrale in Cybersecurity e continuo a imparare attraverso CTF, strumenti di sicurezza e la gestione della mia infrastruttura.",
      profilePrint:
        "Ho imparato a programmare da autodidatta alle medie, poi ho studiato Informatica lavorando per mantenermi. All’università, CyberChallenge.IT ha acceso la mia passione per la cybersecurity, che oggi coltivo attraverso la magistrale, le CTF e i progetti di sicurezza.",
      portraitAlt: "Ritratto professionale di Edoardo Balzano",
      security: {
        introduction:
          "CyberChallenge.IT è stato il punto di svolta del mio percorso verso la sicurezza. La pratica Attack/Defense ha collegato le mie basi di programmazione allo studio dei servizi vulnerabili e del loro traffico.",
        highlights: [
          "Ho partecipato come finalista all’8ª edizione di CyberChallenge.IT nel 2024, rappresentando l’Università di Torino dopo attività pratiche su web, binary, crittografia, reti e challenge Attack/Defense.",
          "Nelle simulazioni Attack/Defense ho approfondito l’analisi del traffico e dei pattern d’attacco, trasformando un problema pratico nel mio progetto di tesi triennale, CTF Hammer.",
        ],
        practice:
          "Continuo ad allenarmi su macchine e challenge di Hack The Box, sviluppando un metodo di ricognizione, sfruttamento e documentazione. I writeup tecnici mi aiutano a rendere esplicito e ripetibile ciò che imparo.",
        printSummary:
          "Finalista CyberChallenge.IT 2024 (8ª edizione), Università di Torino. Le simulazioni Attack/Defense hanno dato forma alla tesi CTF Hammer. Pratica continua su macchine e challenge Hack The Box, documentata attraverso writeup tecnici.",
      },
      projectPrintSummaries: {
        "ctf-hammer-it": "Tesi triennale individuale: strumento distribuito per analizzare traffico Attack/Defense con tshark, Flask, SvelteKit, MongoDB, RabbitMQ/Celery e Docker Compose. Testato nelle simulazioni CyberChallenge; non usato nella finale nazionale per il rischio di saturare la rete durante la raccolta del traffico.",
        "malware-analyzer-it": "Pipeline Python per analisi statica HTA/JAR, euristiche spiegabili, valutazione opzionale con modelli linguistici, CLI e test funzionali.",
        "aquasecure-it": "Progetto accademico di gruppo a Sabancı: sicurezza SCADA simulata, isolamento con reti Docker e catena d’attacco SQLi → SSRF → Modbus.",
      },
      workSummaries: {
        "Il MuMa": "Ho coordinato il servizio di sala, il team e le attività quotidiane.",
        "Osteria La Cantinella": "Servizio agli ospiti e collaborazione con il team di sala.",
      },
      educationTitle: "Formazione ed esperienza internazionale",
      projectsTitle: "Progetti di sicurezza selezionati",
      practiceTitle: "CyberChallenge e pratica CTF",
      credentialPdfLabel: "Certificato PDF",
      credentialHtbLabel: "Hack The Box",
      credentialWriteupsLabel: "Writeup tecnici",
      languagesTitle: "Lingue",
      leadershipTitle: "Altre esperienze lavorative",
      skillsTitle: "Competenze tecniche",
      skillsToolsLabel: "Strumenti",
      skillsContext:
        "Direzione attuale: sicurezza di container, infrastrutture e reti. Le evidenze arrivano da servizi Linux self-hosted, networking Docker, analisi del traffico e tooling di sicurezza.",
      contactTitle: "Contatti",
      privacyConsent:
        "Autorizzo il trattamento dei miei dati personali ai sensi del Regolamento (UE) 2016/679 (GDPR) e della normativa vigente.",
      evidenceTitle: "Mappa delle evidenze",
      evidenceIntro:
        "Le competenze contano quando sono collegate al lavoro svolto. Questa mappa mostra dove è visibile ogni area.",
      projectLabels: {
        contribution: "Cosa dimostra",
        evidence: "Evidenza",
      },
    },
    education: [
      {
        organization: "Politecnico di Torino",
        role: "Laurea magistrale in Cybersecurity",
        period: "In corso",
        location: "Torino, Italia",
        logo: "/media/polito-logo.png",
        logoAlt: "Logo del Politecnico di Torino",
        summary:
          "Formazione avanzata in cybersecurity, con direzione verso sicurezza di container, infrastrutture e reti.",
      },
      {
        organization: "Sabancı University",
        role: "Scambio Erasmus",
        period: "Un anno accademico · 2025/26",
        location: "Istanbul, Türkiye",
        logo: "/media/sabanci-logo.jpg",
        logoAlt: "Logo di Sabancı University",
        summary:
          "Esperienza internazionale di un anno che dimostra indipendenza, adattabilità, comunicazione in inglese e collaborazione interculturale. Il corso includeva sicurezza OT/ICS e il progetto collaborativo AquaSecure.",
      },
      {
        organization: "Università di Torino",
        role: "Laurea triennale in Informatica",
        period: "Completata nel 2024",
        location: "Torino, Italia",
        logo: "/media/unito-logo.svg",
        logoAlt: "Logo dell’Università degli Studi di Torino",
        summary:
          "Basi in reti, sistemi operativi, sviluppo software e sicurezza. Progetto di tesi: CTF Hammer.",
        relatedProject: {
          name: "Finalista CyberChallenge.IT · 8ª Edizione, 2024",
          summary:
            "Ho rappresentato l’Università di Torino dopo attività pratiche su web, binary, crypto, network e challenge Attack/Defense.",
          href: "/media/cyberchallenge-2024-edoardo-balzano.pdf",
        },
      },
    ],
    leadership: [
      {
        organization: "Il MuMa",
        role: "Responsabile di sala",
        period: "Circa 2024–2026",
        summary:
          "Ho gestito ordini ai fornitori, prenotazioni, telefono, cassa, inventario biancheria, coordinamento del team, esperienza ospite e una cantina da oltre 80 etichette.",
        details: ["Responsabilità", "Lucidità sotto pressione", "Comunicazione affidabile"],
      },
      {
        organization: "Osteria La Cantinella",
        role: "Cameriere / Sala",
        period: "Circa set 2022–2024",
        summary:
          "Servizio attento in un ambiente dinamico, mantenendo un coordinamento chiaro con il resto del team.",
        details: ["Affidabilità", "Giudizio nel servizio", "Coordinamento"],
      },
    ],
    skillGroups: [
      {
        title: "Operazioni infrastrutturali e container",
        summary:
          "Ambienti Docker basati su Linux, isolamento dei servizi, gestione dell’homelab e accesso controllato.",
        skills: [
          "Linux",
          "Docker",
          "Docker Compose",
          "Reti Docker",
          "Tailscale",
          "Cloudflare Tunnel",
        ],
      },
      {
        title: "Analisi della sicurezza e automazione",
        summary:
          "Tooling di sicurezza in Python e analisi di applicazioni e traffico di rete dimostrate attraverso CTF Hammer, malware analysis e HTB.",
        skills: [
          "Python",
          "tshark",
          "Analisi del traffico",
          "Analisi statica",
          "Testing",
        ],
      },
      {
        title: "Web e sistemi distribuiti",
        summary:
          "Connessione di interfacce, API, worker, database e code in progetti di sicurezza end-to-end.",
        skills: [
          "Flask",
          "TypeScript / Svelte",
          "MongoDB",
          "RabbitMQ / Celery",
          "WebSockets",
        ],
      },
    ],
    languages: [
      { name: "Italiano", level: "Madrelingua" },
      { name: "Inglese", level: "C1" },
      { name: "Francese", level: "In apprendimento" },
    ],
  },
};

export const socialLinks = links;

export const business = {
  email: "edoardo@edoardobalzano.com",
  vatNumber: "13506750010",
};
