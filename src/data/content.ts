export interface EducationStage {
  id: string;
  stage: string;
  institution: string;
  degree: string;
  period: string;
}

export interface AchievementItem {
  id: string;
  index: string;
  rankNumber: string;
  institution: string;
  rank: string;
  context: string;
  motif: "orbital" | "podium" | "swarm" | "vector";
  featured?: boolean;
  verificationNote?: string;
}

export interface EvalloStage {
  id: string;
  step: string;
  title: string;
  tool: string;
  headline: string;
  description: string;
  focusPoints: string[];
}

export interface PygxConnection {
  targetId: string;
  flowLabel: string;
}

export interface PygxStakeholder {
  id: string;
  label: string;
  role: string;
  description: string;
  programmeInteractions: string[];
  connections: PygxConnection[];
}

export interface PortfolioOrbitNode {
  id: string;
  code: string;
  label: string;
  sectionId: string;
  summary: string;
  highlight: string;
}

export interface ProjectCase {
  id: string;
  index: string;
  title: string;
  context: string;
  problem: string;
  objective: string;
  contribution: string;
  outcome: string;
  motif: "telemetry" | "ecosystem" | "architecture";
}

export interface SkillItem {
  id: string;
  index: string;
  name: string;
  role: string;
  summary: string;
}

export const siteContent = {
  seo: {
    title: "Prakhar Pandey | Product Management, Strategy & Data",
    description:
      "Portfolio of Prakhar Pandey - Product Management, Strategy, Data & Problem Solving. 8+ national-level case competition finals across IIM Bangalore, FLAME University Pune, BITS Goa, and IIM Indore.",
    monogram: "PP",
    url: "https://prakharpandey.com", // [CONFIRM: custom domain]
  },

  resume: {
    label: "Download Resume",
    href: "/Prakhar_Pandey_Resume.pdf",
    downloadName: "Prakhar_Pandey_Resume.pdf",
    statusNote: "",
  },

  loader: {
    title: "PRAKHAR PANDEY",
    skipLabel: "Skip",
    sessionKey: "pp_crimson_boot_seen",
  },

  navigation: {
    items: [
      { id: "hero", label: "Home" },
      { id: "about", label: "About" },
      { id: "education", label: "Education" },
      { id: "achievements", label: "Achievements" },
      { id: "experience", label: "Experience" },
      { id: "projects", label: "Projects" },
      { id: "skills", label: "Skills" },
      { id: "contact", label: "Contact" },
    ],
  },

  hero: {
    name: "PRAKHAR PANDEY",
    identity: "Product Management  |  Strategy  |  Data & Problem Solving",
    intro:
      "I break down ambiguous business and product problems using structured strategy, hands-on analytics, and clear design thinking - tested across national case arenas and live product teams.",
    primaryCta: {
      label: "Explore Achievements",
      target: "#achievements",
    },
    secondaryCta: {
      label: "View Experience",
      target: "#experience",
    },
    photo: {
      src: "/api/portrait", // Serves /public/images/prakhar.jpg
      fallbackSrc: "/images/profile-placeholder.svg",
      alt: "Prakhar Pandey 3D digital portrait",
    },
    scrollLabel: "Scroll to explore",
  },

  about: {
    eyebrow: "About Me",
    headline: "Structured thinking, grounded in data.",
    narrative:
      "I enjoy dissecting complex problems into clear decisions - finding where users hesitate, where operations lose momentum, and how a better system restores flow. Whether working inside an analytics pipeline or presenting under national competition pressure, I focus on clarity before speed.",
    editorialHighlight: "Clarity before speed.",
    pillars: [
      { label: "Focus", value: "Product Strategy & Systems" },
      { label: "Approach", value: "Data-backed problem framing" },
      { label: "Track", value: "IIT (ISM) Dhanbad → IIM Mumbai" },
    ],
  },

  education: {
    eyebrow: "Education",
    headline: "A trajectory in motion.",
    stages: [
      {
        id: "edu-iit",
        stage: "Stage 01",
        institution: "IIT (ISM) Dhanbad",
        degree: "B.Tech in Mining Engineering",
        period: "2025–2029",
      },
      {
        id: "edu-iim",
        stage: "Stage 02",
        institution: "IIM Mumbai",
        degree: "MBA in Logistics and Supply Chain Management",
        period: "2029–2030",
      },
    ] as EducationStage[],
  },

  achievements: {
    eyebrow: "Hall of Wins",
    statNumber: "8+",
    headline: "NATIONAL-LEVEL CASE COMPETITION FINALS",
    subline:
      "Tested against thousands of competing student teams nationwide. Additional competition entries will be added as details are confirmed.",
    items: [
      {
        id: "ach-iimb",
        index: "01",
        rankNumber: "05",
        institution: "IIM Bangalore",
        rank: "Top 5 among 3,200 participants.",
        context:
          "Advanced through competitive elimination rounds to place inside the top 5 out of 3,200 national participants.",
        motif: "orbital",
        featured: true,
        verificationNote: "Exact competition details to be verified.",
      },
      {
        id: "ach-flame",
        index: "02",
        rankNumber: "03",
        institution: "FLAME University, Pune",
        rank: "3rd Position.",
        context:
          "Secured a 3rd-place national podium finish at FLAME University, Pune.",
        motif: "podium",
        featured: true,
      },
      {
        id: "ach-bits",
        index: "03",
        rankNumber: "10",
        institution: "BITS Goa",
        rank: "Top 10 among 7,000+ participating teams.",
        context:
          "Placed in the top 10 nationally across a field of more than 7,000 competing teams.",
        motif: "swarm",
        featured: false,
      },
      {
        id: "ach-iimi",
        index: "04",
        rankNumber: "FIN",
        institution: "IIM Indore",
        rank: "National Finalist.",
        context:
          "Selected as a national finalist at IIM Indore.",
        motif: "vector",
        featured: false,
      },
    ] as AchievementItem[],
  },

  experience: {
    eyebrow: "Experience",
    headline: "Data and strategy in motion.",
    evallo: {
      company: "EVALLO.ai",
      role: "Product Strategist - EVALLO.ai",
      workflowLabel: "Google Analytics 4 → SQL → Figma → Product Thinking and Design",
      summary:
        "Contributed to product strategy, analytics, and understanding user behaviour across a connected workflow.",
      disclaimer:
        "Illustrative conceptual visualisations demonstrating the analytical workflow - no unverified company metrics or business outcomes are claimed.",
      stages: [
        {
          id: "analytics",
          step: "01",
          title: "Google Analytics 4",
          tool: "Analytics & User Behaviour",
          headline: "Understanding user interaction and drop-off points.",
          description:
            "Understand how users interact with a product. Identify engagement patterns, user journeys, events and potential drop-off points.",
          focusPoints: [
            "Engagement patterns & event flows",
            "Traffic and acquisition source segmentation",
            "User journeys & potential drop-off points",
          ],
        },
        {
          id: "data",
          step: "02",
          title: "SQL",
          tool: "Data Analysis",
          headline: "Retrieving and analysing structured behaviour data.",
          description:
            "Retrieve, filter and analyse relevant data to investigate user behaviour and identify useful patterns.",
          focusPoints: [
            "Querying & filtering structured product tables",
            "Investigating behavioural cohorts & patterns",
            "Validating observations surfaced in GA4",
          ],
        },
        {
          id: "design",
          step: "03",
          title: "Figma / Product Thinking and Design",
          tool: "Figma",
          headline: "Translating analytical insights into interface wireframes.",
          description:
            "Translate analytical insights into product improvements, user flows and interface wireframes. Use Figma to visualise and communicate possible solutions.",
          focusPoints: [
            "Converting analytics insights into user flows",
            "Designing wireframes & visualising solutions in Figma",
            "Communicating clear hierarchy and next steps",
          ],
        },
      ] as EvalloStage[],
      loopSummary:
        "Each stage informs the next: Google Analytics 4 reveals where users hesitate, SQL investigates why in structured data, and Figma turns those insights into clear interface solutions.",
    },
    pureIndia: {
      company: "PURE India",
      role: "Consulting Project - PURE Youth Global Exchange (PYGX)",
      summary:
        "Contributed to work related to the PURE Youth Global Exchange (PYGX) programme, structuring operational coordination across its full stakeholder ecosystem.",
      bullets: [
        "Understanding the programme structure.",
        "Identifying operational challenges.",
        "Developing a programme management and operational framework.",
        "Working on stakeholder-related considerations.",
      ],
      stakeholders: [
        {
          id: "students",
          label: "Students",
          role: "Exchange Participants",
          description:
            "Core exchange participants whose readiness, onboarding, guidance, and milestone transitions sit at the centre of the PYGX experience.",
          programmeInteractions: [
            "Navigate school-coordinated preparation and programme milestones.",
            "Receive structured guidance from mentors while staying connected with home and host families.",
          ],
          connections: [
            { targetId: "schools", flowLabel: "Academic coordination" },
            { targetId: "families", flowLabel: "Readiness & home support" },
            { targetId: "mentors", flowLabel: "Structured guidance" },
            { targetId: "organisation", flowLabel: "Programme onboarding" },
          ],
        },
        {
          id: "schools",
          label: "Schools",
          role: "Institutional Partners",
          description:
            "Educational institutions coordinating academic alignment, student participation, and recurring communication across the exchange timeline.",
          programmeInteractions: [
            "Align student participation schedules with institutional calendars.",
            "Coordinate programme touchpoints directly with PURE India and family expectations.",
          ],
          connections: [
            { targetId: "students", flowLabel: "Participant selection & calendars" },
            { targetId: "families", flowLabel: "Guardian communication" },
            { targetId: "organisation", flowLabel: "Operational framework alignment" },
          ],
        },
        {
          id: "families",
          label: "Families",
          role: "Host & Home Support",
          description:
            "Home and host support networks requiring clear expectations, transparent programme milestones, and reliable trust checkpoints.",
          programmeInteractions: [
            "Support student readiness before and during exchange phases.",
            "Stay informed through structured communication routed with schools and PURE India.",
          ],
          connections: [
            { targetId: "students", flowLabel: "Participant readiness & care" },
            { targetId: "schools", flowLabel: "Calendar & briefing alignment" },
            { targetId: "organisation", flowLabel: "Clear milestone communication" },
          ],
        },
        {
          id: "mentors",
          label: "Mentors",
          role: "Programme Guidance",
          description:
            "Guided advisors supporting participant growth through defined checkpoints embedded inside the programme management framework.",
          programmeInteractions: [
            "Deliver consistent mentorship checkpoints across the exchange cycle.",
            "Coordinate guidance priorities with the PURE India core operational team.",
          ],
          connections: [
            { targetId: "students", flowLabel: "Ongoing mentorship checkpoints" },
            { targetId: "organisation", flowLabel: "Framework feedback loop" },
            { targetId: "corporate", flowLabel: "Perspective & advisory alignment" },
          ],
        },
        {
          id: "organisation",
          label: "Organisation",
          role: "PURE India Core Team",
          description:
            "Central coordinating body establishing a repeatable programme management and operational framework across every stakeholder group.",
          programmeInteractions: [
            "Connects internal programme execution with schools, families, mentors, and students.",
            "Structures reporting and coordination touchpoints for external partners.",
          ],
          connections: [
            { targetId: "students", flowLabel: "Core programme operations" },
            { targetId: "schools", flowLabel: "Partner framework" },
            { targetId: "families", flowLabel: "Support & clarity checkpoints" },
            { targetId: "mentors", flowLabel: "Guidance structure" },
            { targetId: "corporate", flowLabel: "Structured reporting & alignment" },
          ],
        },
        {
          id: "corporate",
          label: "Corporate stakeholders",
          role: "External Partners",
          description:
            "External partners supporting programme continuity, expecting structured reporting, clear governance, and defined collaborative touchpoints.",
          programmeInteractions: [
            "Interface with the PURE India core team around structured programme reporting.",
            "Reinforce broader stakeholder visibility alongside mentors and institutional partners.",
          ],
          connections: [
            { targetId: "organisation", flowLabel: "Governance & reporting alignment" },
            { targetId: "mentors", flowLabel: "Advisory & ecosystem visibility" },
            { targetId: "schools", flowLabel: "Institutional outreach" },
          ],
        },
      ] as PygxStakeholder[],
    },
  },

  projects: {
    eyebrow: "Projects",
    headline: "Problem, structure, and contribution.",
    subline:
      "Case breakdowns designed for clarity and easy expansion as future work is added.",
    items: [
      {
        id: "proj-evallo",
        index: "01",
        title: "EVALLO.ai Product Behaviour & Flow Strategy",
        context: "Product Strategy · Analytics & Wireframing",
        problem:
          "Understanding where users drop off or lose momentum requires linking surface behaviour with underlying product data.",
        objective:
          "Map user behaviour patterns, validate root causes in underlying tables, and propose clearer interface improvements.",
        contribution:
          "Analysed user journeys in Google Analytics 4, retrieved and analysed supporting data via SQL, and translated findings into product design concepts in Figma.",
        outcome:
          "Verified quantitative business metrics are intentionally omitted - outcome details will be added once confirmed.",
        motif: "telemetry",
      },
      {
        id: "proj-pygx",
        index: "02",
        title: "PURE Youth Global Exchange (PYGX) Framework",
        context: "PURE India · Operations & Stakeholder Consulting",
        problem:
          "Coordinating an exchange programme across students, schools, families, mentors, the organisation, and corporate stakeholders creates operational complexity.",
        objective:
          "Establish a cohesive programme management and operational framework tailored to PYGX.",
        contribution:
          "Studied the existing programme structure, surfaced operational challenges, developed a structured management framework, and mapped stakeholder considerations.",
        outcome:
          "Implementation metrics are intentionally omitted - verified outcome details to be added when confirmed.",
        motif: "ecosystem",
      },
      {
        id: "proj-cases",
        index: "03",
        title: "National Case Competition Frameworks",
        context: "Strategy & Problem Solving · 8+ National Finals",
        problem:
          "National business cases require turning incomplete market and operational clues into a defensible strategy under tight time limits.",
        objective:
          "Deliver structured problem breakdowns, sound analytical reasoning, and clear recommendations before national juries.",
        contribution:
          "Led problem structuring, strategic synthesis, and competitive presentation across multiple B-school and engineering arenas.",
        outcome:
          "Top 5 among 3,200 at IIM Bangalore, 3rd Position at FLAME University Pune, Top 10 among 7,000+ teams at BITS Goa, and National Finalist at IIM Indore.",
        motif: "architecture",
      },
    ] as ProjectCase[],
  },

  skills: {
    eyebrow: "Skills & Tools",
    headline: "Confirmed toolkit.",
    subline:
      "Tools applied directly across product strategy, data retrieval, and interface design.",
    items: [
      {
        id: "ga4",
        index: "01",
        name: "Google Analytics 4 (GA4)",
        role: "Product Analytics",
        summary:
          "Understanding user behaviour, analysing engagement, tracking events, exploring acquisition channels and identifying user journey drop-offs.",
      },
      {
        id: "sql",
        index: "02",
        name: "SQL",
        role: "Data Retrieval & Analysis",
        summary:
          "Writing queries to retrieve, filter and analyse structured data, investigate patterns and answer product-related questions.",
      },
      {
        id: "figma",
        index: "03",
        name: "Figma",
        role: "Product Design",
        summary:
          "Creating wireframes, designing user flows and translating product insights into clear interface concepts.",
      },
      {
        id: "python",
        index: "04",
        name: "Python",
        role: "Data Analysis",
        summary:
          "Using Python for basic data manipulation, analysis and working with datasets to identify useful patterns.",
      },
    ] as SkillItem[],
  },

  contact: {
    eyebrow: "Contact",
    headline: "Let's build something meaningful.",
    subline:
      "Connect directly via email or LinkedIn below.",
    email: {
      label: "Email",
      value: "prakharpandey510@gmail.com",
      href: "mailto:prakharpandey510@gmail.com",
    },
    linkedin: {
      label: "Profile",
      value: "LinkedIn",
      href: "https://www.linkedin.com/in/prakhar-pandey-b74013377",
    },
  },

  footer: {
    brand: "PRAKHAR PANDEY",
    note: "Product Management · Strategy · Data & Problem Solving",
    copyright: "© 2026 Prakhar Pandey.",
    backToTop: "Back to top",
  },

  portfolioExplorer: {
    eyebrow: "INTERACTIVE PORTFOLIO RADAR",
    headline: "Navigate every chapter from one orbital core.",
    subline:
      "Select any node to preview that chapter and glide straight to it.",
    nodes: [
      {
        id: "about",
        code: "01",
        label: "About",
        sectionId: "about",
        summary:
          "How I frame ambiguous problems across product strategy, analytics, and operational structure.",
        highlight: "Mindset & Core Approach",
      },
      {
        id: "education",
        code: "02",
        label: "Education",
        sectionId: "education",
        summary:
          "Integrated progression from B.Tech at IIT (ISM) Dhanbad (2025–2029) to MBA in Logistics & SCM at IIM Mumbai (2029–2030).",
        highlight: "IIT (ISM) Dhanbad → IIM Mumbai",
      },
      {
        id: "achievements",
        code: "03",
        label: "Achievements",
        sectionId: "achievements",
        summary:
          "8+ national-level case competition finals including IIM Bangalore (Top 5 of 3,200), FLAME (3rd), BITS Goa (Top 10 of 7,000+), and IIM Indore.",
        highlight: "8+ National Case Finals",
      },
      {
        id: "experience",
        code: "04",
        label: "Experience",
        sectionId: "experience",
        summary:
          "Product Strategist at EVALLO.ai (GA4 → SQL → Figma) and Operations Consulting for PURE India's PYGX ecosystem.",
        highlight: "EVALLO.ai & PURE India",
      },
      {
        id: "projects",
        code: "05",
        label: "Projects",
        sectionId: "projects",
        summary:
          "Structured case breakdowns linking problem definition, objective, personal contribution, and verified outcomes.",
        highlight: "Portfolio / Projects · Case Breakdowns",
      },
      {
        id: "skills",
        code: "06",
        label: "Skills",
        sectionId: "skills",
        summary:
          "Confirmed core toolkit across Google Analytics 4 (GA4), SQL data querying, and Figma product design.",
        highlight: "GA4 · SQL · Figma",
      },
      {
        id: "contact",
        code: "07",
        label: "Contact",
        sectionId: "contact",
        summary:
          "Direct placeholders for email, LinkedIn profile, and Prakhar Pandey's resume download.",
        highlight: "Connect & Resume",
      },
    ] as PortfolioOrbitNode[],
  },
};
