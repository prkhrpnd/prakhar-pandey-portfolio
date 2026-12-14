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

export interface EvalloStageDetail {
  label: string;
  text: string;
}

export interface InterviewBuddySection {
  code: string;
  title: string;
  shortLabel: string;
  items: string[];
}

export interface InterviewBuddyExperienceData {
  company: string;
  role: string;
  employmentType: string;
  shortSummary: string;
  overview: string;
  pillars: string[];
  sections: InterviewBuddySection[];
}

export interface EvalloStage {
  id: string;
  step: string;
  title: string;
  tool: string;
  headline: string;
  description: string;
  focusPoints: string[];
  details: EvalloStageDetail[];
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
  challengeHeading: string;
  problemLabel: string;
  problem: string;
  objectiveHeading: string;
  objectiveLabel: string;
  objective: string;
  contributionHeading: string;
  contributionSteps: string[];
  contributionDetail: string;
  outcomeHeading: string;
  outcomeFlow: string[];
  outcomeDetail: string;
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
    interviewBuddy: {
      company: "InterviewBuddy",
      role: "Product & Growth Intern",
      employmentType: "Internship",
      shortSummary:
        "Product improvement, growth strategy, data analysis, AI automation, and candidate experience optimisation.",
      overview:
        "My role at InterviewBuddy focuses on improving the overall product and growth ecosystem by combining product thinking, data analysis, and automation.",
      pillars: ["Data & AI", "Growth", "Product UX", "Impact"],
      sections: [
        {
          code: "A",
          title: "Candidate Data & AI Automation",
          shortLabel: "Candidate Data & AI",
          items: [
            "Understanding and organising candidate data.",
            "Identifying gaps in existing operational processes.",
            "Exploring AI-powered automation for repetitive tasks.",
            "Improving candidate segmentation, personalised communication, and automated follow-ups.",
          ],
        },
        {
          code: "B",
          title: "Candidate Acquisition & Growth",
          shortLabel: "Acquisition & Growth",
          items: [
            "Understanding user segments, including fresh graduates, placement aspirants, and working professionals.",
            "Exploring targeted marketing campaigns to improve candidate acquisition and visibility.",
            "Improving landing-page personalisation.",
            "Optimising the candidate journey from discovery to purchase.",
          ],
        },
        {
          code: "C",
          title: "Product Experience & Optimisation",
          shortLabel: "Product Optimisation",
          items: [
            "Analysing existing product workflows and identifying customer pain points.",
            "Improving pricing clarity and service transparency.",
            "Researching product problems and proposing improvements.",
            "Creating wireframes and prototypes.",
            "Coordinating with the development team and tracking implemented improvements through relevant metrics.",
          ],
        },
        {
          code: "D",
          title: "Business & Product Impact",
          shortLabel: "Business & Product Impact",
          items: [
            "Leveraging data, technology, and AI to improve operational efficiency.",
            "Creating a more personalised candidate experience.",
            "Improving user engagement and conversion opportunities.",
            "Contributing to long-term product growth and business objectives.",
          ],
        },
      ],
    } as InterviewBuddyExperienceData,
    evallo: {
      company: "Evallo.ai",
      role: "Product Strategy Intern",
      shortSummary:
        "Product strategy, user behaviour analytics, SQL insight extraction, and data-driven UX improvements.",
      workflowLabel: "GA4 (Understand Users) → SQL (Extract Insights) → Figma (Translate into Design)",
      summary: "GA4 · SQL · Figma Product Strategy Workflow",
      disclaimer:
        "Illustrative sample workflow data - no unverified company metrics claimed.",
      stages: [
        {
          id: "analytics",
          step: "01",
          title: "Google Analytics 4",
          tool: "Understand Users",
          headline: "Behaviour, engagement & drop-off dashboard.",
          description:
            "Analysed user journeys, engagement patterns, and funnel drop-offs.",
          focusPoints: ["Engagement", "Acquisition", "Drop-Offs"],
          details: [
            {
              label: "What I analysed",
              text: "User engagement patterns, event interactions, acquisition channels, and step-by-step journeys.",
            },
            {
              label: "What I identified",
              text: "Mid-flow hesitation and drop-off points where exploratory users stalled before completing key actions.",
            },
            {
              label: "How I used GA4",
              text: "Examined funnel narrowing and traffic-source splits to isolate where UX friction occurred.",
            },
          ],
        },
        {
          id: "data",
          step: "02",
          title: "SQL",
          tool: "Extract Insights",
          headline: "Raw logs filtered into structured cohorts.",
          description:
            "Queried and filtered event datasets to validate behavioural signals.",
          focusPoints: ["Extraction", "Filtering", "Cohorts"],
          details: [
            {
              label: "Data worked with",
              text: "Underlying product event logs, session stages, acquisition sources, and user cohort tables.",
            },
            {
              label: "Extraction & filtering",
              text: "Wrote structured SQL queries using SELECT, WHERE, and GROUP BY to isolate exit clusters from raw noise.",
            },
            {
              label: "Workflow support",
              text: "Validated surface GA4 patterns with clean tabular cohorts to prioritise concrete UX improvements.",
            },
          ],
        },
        {
          id: "design",
          step: "03",
          title: "Figma",
          tool: "Design Concepts",
          headline: "Translating insights into clear wireframes.",
          description:
            "Visualised user flows and wireframe concepts from data insights.",
          focusPoints: ["User Flows", "Wireframes", "Hierarchy"],
          details: [
            {
              label: "Design contribution",
              text: "Created wireframe explorations and streamlined step-by-step user flows inside Figma.",
            },
            {
              label: "Insights to design decisions",
              text: "Separated competing actions into a clear visual hierarchy and focused primary CTA to address observed drop-off friction (conceptual exploration, not claimed as shipped production metrics).",
            },
          ],
        },
      ] as EvalloStage[],
      loopSummary:
        "GA4 → SQL → Figma connected product strategy loop.",
    },
    pureIndia: {
      company: "PURE India",
      role: "Consulting Project - PURE Youth Global Exchange (PYGX)",
      summary: "PYGX 6-Stakeholder Coordination Network",
      bullets: [
        "Research & discovery",
        "Stakeholder mapping",
        "Issue-tree structuring",
        "Operational analysis",
      ],
      stakeholders: [
        {
          id: "students",
          label: "Students",
          role: "Career awareness & milestones",
          description:
            "Core exchange participants navigating onboarding readiness, mentorship guidance, and milestone transitions.",
          programmeInteractions: [],
          connections: [
            { targetId: "schools", flowLabel: "Academic coordination" },
            { targetId: "families", flowLabel: "Home support" },
            { targetId: "mentors", flowLabel: "Guidance" },
            { targetId: "organisation", flowLabel: "Onboarding" },
          ],
        },
        {
          id: "schools",
          label: "Schools",
          role: "Access & coordination",
          description:
            "Institutional partners aligning student selection, academic calendars, and recurring programme delivery.",
          programmeInteractions: [],
          connections: [
            { targetId: "students", flowLabel: "Selection & calendars" },
            { targetId: "families", flowLabel: "Guardian updates" },
            { targetId: "organisation", flowLabel: "Programme delivery" },
          ],
        },
        {
          id: "families",
          label: "Families",
          role: "Trust & decision support",
          description:
            "Home and host support networks aligned through clear expectations, briefings, and safety checkpoints.",
          programmeInteractions: [],
          connections: [
            { targetId: "students", flowLabel: "Readiness & care" },
            { targetId: "schools", flowLabel: "Briefing alignment" },
            { targetId: "organisation", flowLabel: "Milestone clarity" },
          ],
        },
        {
          id: "mentors",
          label: "Mentors",
          role: "Industry exposure & guidance",
          description:
            "Advisors providing practical insights and structured checkpoints across the exchange cycle.",
          programmeInteractions: [],
          connections: [
            { targetId: "students", flowLabel: "Mentorship" },
            { targetId: "organisation", flowLabel: "Feedback loop" },
            { targetId: "corporate", flowLabel: "Advisory alignment" },
          ],
        },
        {
          id: "organisation",
          label: "Organisation",
          role: "Coordination & execution",
          description:
            "PURE India core team establishing a repeatable operational framework uniting every stakeholder group.",
          programmeInteractions: [],
          connections: [
            { targetId: "students", flowLabel: "Core operations" },
            { targetId: "schools", flowLabel: "Partner framework" },
            { targetId: "families", flowLabel: "Support checkpoints" },
            { targetId: "mentors", flowLabel: "Guidance structure" },
            { targetId: "corporate", flowLabel: "Reporting" },
          ],
        },
        {
          id: "corporate",
          label: "Corporate stakeholders",
          role: "CSR support & governance",
          description:
            "External partners supporting continuity through structured governance, reporting, and advisory visibility.",
          programmeInteractions: [],
          connections: [
            { targetId: "organisation", flowLabel: "Governance & reporting" },
            { targetId: "mentors", flowLabel: "Advisory visibility" },
            { targetId: "schools", flowLabel: "Outreach" },
          ],
        },
      ] as PygxStakeholder[],
    },
  },

  projects: {
    eyebrow: "Projects",
    headline: "Visual case breakdowns.",
    subline: "Explore each project visually or expand View More for full case details.",
    items: [
      {
        id: "proj-pygx",
        index: "01",
        title: "PURE Youth Global Exchange (PYGX) Framework",
        context: "PURE India · Operations Consulting",
        challengeHeading: "Operational Challenge",
        problemLabel: "6-Stakeholder Complexity",
        problem:
          "Coordinating an international youth exchange across students, schools, families, mentors, internal operations, and corporate partners created fragmented touchpoints and operational bottlenecks.",
        objectiveHeading: "Unified Objective",
        objectiveLabel: "Unified PYGX Framework",
        objective:
          "Establish a cohesive programme-management and operational framework aligning every stakeholder lifecycle.",
        contributionHeading: "My Contribution",
        contributionSteps: [
          "Research & discovery",
          "Stakeholder mapping",
          "Issue-tree development",
          "Operational analysis",
        ],
        contributionDetail:
          "Studied the end-to-end PYGX programme structure, identified operational bottlenecks via structured issue-tree mapping, mapped all six stakeholder touchpoints, and built a repeatable management framework.",
        outcomeHeading: "Framework Deliverable",
        outcomeFlow: [
          "Research",
          "Problem Structuring",
          "Stakeholder Mapping",
          "Strategic Recommendations",
        ],
        outcomeDetail:
          "Delivered a complete operational management framework and stakeholder coordination blueprint ready for programme rollout. Verified quantitative impact numbers are intentionally omitted until confirmed.",
        motif: "ecosystem",
      },
      {
        id: "proj-cases",
        index: "02",
        title: "National Case Competition Frameworks",
        context: "Strategy & Problem Solving · 8+ National Finals",
        challengeHeading: "Market & Data Challenge",
        problemLabel: "Ambiguous Market Clues",
        problem:
          "National business cases require turning incomplete operational, pricing, and market data into a defensible strategy under tight time limits.",
        objectiveHeading: "Strategic Objective",
        objectiveLabel: "Jury-Ready Strategy",
        objective:
          "Deliver structured problem breakdowns, clear analytical logic, and actionable recommendations before national juries.",
        contributionHeading: "Analytical Approach",
        contributionSteps: [
          "Problem structuring",
          "Root-cause analysis",
          "Strategy synthesis",
          "Jury presentation",
        ],
        contributionDetail:
          "Led root-cause issue framing, quantitative logic structuring, competitive benchmarking, and executive deck presentation across top national B-school and engineering arenas.",
        outcomeHeading: "Final Strategy & Outcomes",
        outcomeFlow: [
          "IIM Bangalore · Top 5 / 3,200",
          "FLAME · 3rd Place",
          "BITS Goa · Top 10 / 7,000+",
          "IIM Indore · Finalist",
        ],
        outcomeDetail:
          "Placed Top 5 among 3,200 participants at IIM Bangalore, 3rd Position at FLAME University Pune, Top 10 among 7,000+ teams at BITS Goa, and National Finalist at IIM Indore.",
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
      label: "Direct",
      value: "Email",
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
