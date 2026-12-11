export type RicaLensId = "research" | "impact" | "creativity" | "activism";

export interface RicaLens {
  id: RicaLensId;
  index: string;
  letter: string;
  name: string;
  verb: string;
  description: string;
  domain: string;
  accent: string;
  glow: string;
  borderTint: string;
}

export const RICA_LENSES: RicaLens[] = [
  {
    id: "research",
    index: "01",
    letter: "R",
    name: "Research",
    verb: "Investigate",
    description:
      "Investigating and understanding the problems and possibilities around us.",
    domain: "Inquiry & Evidence",
    accent: "#93ADFF",
    glow: "rgba(147, 173, 255, 0.22)",
    borderTint: "rgba(147, 173, 255, 0.42)",
  },
  {
    id: "impact",
    index: "02",
    letter: "I",
    name: "Impact",
    verb: "Make a difference",
    description:
      "Asking how knowledge and action change things for people and institutions.",
    domain: "Policy & Practice",
    accent: "#F5B26B",
    glow: "rgba(245, 178, 107, 0.22)",
    borderTint: "rgba(245, 178, 107, 0.42)",
  },
  {
    id: "creativity",
    index: "03",
    letter: "C",
    name: "Creativity",
    verb: "Imagine",
    description:
      "Imagining alternatives through art, innovation and experiment.",
    domain: "Story & Experiment",
    accent: "#C9A4FF",
    glow: "rgba(201, 164, 255, 0.22)",
    borderTint: "rgba(201, 164, 255, 0.42)",
  },
  {
    id: "activism",
    index: "04",
    letter: "A",
    name: "Activism",
    verb: "Transform",
    description:
      "Questioning systems and exploring collective efforts to change them.",
    domain: "Collective Action",
    accent: "#FF8DA1",
    glow: "rgba(255, 141, 161, 0.22)",
    borderTint: "rgba(255, 141, 161, 0.42)",
  },
];

export const RICA_LAUNCH_EVENT = {
  badge: "Launch Event",
  title: "RICA Ideas Forum + website launch",
  dateLabel: "17 December 2026 · 12:00 GMT",
  summary:
    "An inaugural live gathering introducing the RICA Platform, opening the Ideas Forum, and exploring how research, impact, creativity, and activism converge in uncertain times.",
};

export const RICA_FORUM_VOICES = [
  { label: "Researchers", color: "#93ADFF" },
  { label: "Practitioners", color: "#F5B26B" },
  { label: "Creatives", color: "#C9A4FF" },
  { label: "Policymakers", color: "#FF8DA1" },
];

export interface ForumQualifier {
  id: string;
  label: string;
  note: string;
}

export const INAUGURAL_CONVERSATION = {
  eyebrow: "Inaugural Conversation",
  dateLabel: "17 December 2026",
  title: "Beyond Ideas: Turning Knowledge into Change in an Uncertain World",
  question:
    "What does it take for promising ideas to become change when the conditions for producing, funding and using them are uncertain?",
  body: "We will look at what holds ideas back, and what research, evidence, creativity, collaboration and public engagement can do to move them forward.",
  qualifiers: [
    {
      id: "credible",
      label: "Credible",
      note: "Grounded in rigorous inquiry, lived experience, and transparent evidence.",
    },
    {
      id: "fundable",
      label: "Fundable",
      note: "Structured to attract sustained institutional, philanthropic, or civic backing.",
    },
    {
      id: "communicable",
      label: "Communicable",
      note: "Translated clearly across academic, policy, creative, and public audiences.",
    },
    {
      id: "adaptable",
      label: "Adaptable",
      note: "Resilient enough to evolve as political, social, and institutional contexts shift.",
    },
    {
      id: "useful",
      label: "Useful",
      note: "Actionable for the people, communities, and decisions it is meant to serve.",
    },
  ] satisfies ForumQualifier[],
};

export const FORUM_TENSIONS = [
  {
    index: "01",
    title: "Many ideas increasingly struggle to find support",
    tag: "Support & Sustenance",
    accent: "#93ADFF",
    tintBg: "rgba(147, 173, 255, 0.08)",
  },
  {
    index: "02",
    title: "Some evidence fail to get to the people with the relevant lever to take action",
    tag: "Translation & Reach",
    accent: "#F5B26B",
    tintBg: "rgba(245, 178, 107, 0.09)",
  },
  {
    index: "03",
    title: "Creative work with potential to challenge assumptions often goes unrecognised",
    tag: "Visibility & Credit",
    accent: "#C9A4FF",
    tintBg: "rgba(201, 164, 255, 0.08)",
  },
];

export const FORUM_LENS_SUMMARIES = [
  {
    id: "research",
    index: "01",
    letter: "R",
    name: "Research",
    shortDesc: "Investigating and understanding.",
    accent: "#93ADFF",
  },
  {
    id: "impact",
    index: "02",
    letter: "I",
    name: "Impact",
    shortDesc: "Making a difference.",
    accent: "#F5B26B",
  },
  {
    id: "creativity",
    index: "03",
    letter: "C",
    name: "Creativity",
    shortDesc: "Imagining alternatives.",
    accent: "#C9A4FF",
  },
  {
    id: "activism",
    index: "04",
    letter: "A",
    name: "Activism",
    shortDesc: "Questioning and transforming.",
    accent: "#FF8DA1",
  },
];

export const AFTER_EVENT_ARTIFACTS = [
  {
    id: "recording",
    index: "01",
    title: "Recording",
    status: "Coming soon",
    detail: "Full video and audio capture from the inaugural session.",
  },
  {
    id: "highlights",
    index: "02",
    title: "Discussion highlights",
    status: "Coming soon",
    detail: "Curated provocations, questions, and moments of exchange.",
  },
  {
    id: "reflections",
    index: "03",
    title: "Reflections",
    status: "Coming soon",
    detail: "Post-event essays and synthesis notes linked with The RICA Notebook.",
  },
  {
    id: "resources",
    index: "04",
    title: "Resources",
    status: "Coming soon",
    detail: "Reading lists, frameworks, and practical tools shared by speakers.",
  },
];

export interface NotebookReflection {
  id: string;
  lens: RicaLensId;
  lensLabel: string;
  accent: string;
  title: string;
  summary: string;
  dateLabel: string;
  readTime: string;
  status: "published" | "coming-soon";
  featured?: boolean;
  pullQuote?: string;
  previewParagraphs?: string[];
}

export interface NotebookResource {
  id: string;
  kind: "Guide" | "Toolkit" | "Reading list";
  actionLabel: "Download" | "Open";
  lenses: RicaLensId[];
  title: string;
  summary: string;
  status: "coming-soon";
  previewDetail: string;
}

export const FEATURED_REFLECTION: NotebookReflection = {
  id: "research-impact-uncertain-times",
  lens: "impact",
  lensLabel: "Impact",
  accent: "#F5B26B",
  title: "How do you create research impact in uncertain times?",
  summary:
    "Reflections on navigating shifting funding landscapes, institutional constraints, and public urgency without losing sight of why ideas matter.",
  dateLabel: "December 2026",
  readTime: "4 min read",
  status: "published",
  featured: true,
  pullQuote:
    "The future is taking shape while we are still discussing what it might look like.",
  previewParagraphs: [
    "Research impact rarely follows a linear pathway from publication to policy. In moments of economic, political, and institutional uncertainty, the gap between knowing something rigorously and seeing it inform real decisions can feel wider than ever.",
    "Yet uncertainty does not suspend the need for credible evidence, imaginative framing, and sustained collaboration. Instead, it asks us to rethink how ideas travel — from closed seminars into living conversations with practitioners, policymakers, creatives, and communities.",
    "This opening reflection in The RICA Notebook explores practical habits for keeping research credible, communicable, adaptable, and genuinely useful when conditions are in motion.",
  ],
};

export const MORE_REFLECTIONS: NotebookReflection[] = [
  {
    id: "forthcoming-research",
    lens: "research",
    lensLabel: "Research",
    accent: "#93ADFF",
    title: "'Who research help?' Prevailing assumptions about the value and future of academic research.",
    summary:
      "",
    dateLabel: "Forthcoming",
    readTime: "Essay",
    status: "coming-soon",
  },
  {
    id: "forthcoming-creativity",
    lens: "creativity",
    lensLabel: "Creativity",
    accent: "#C9A4FF",
    title: "What can music teach us about collaboration? A reflection on how music elements can be adapted to how we create meaningful outcomes",
    summary:
      "",
    dateLabel: "Forthcoming",
    readTime: "Essay",
    status: "coming-soon",
  },
  {
    id: "forthcoming-activism",
    lens: "activism",
    lensLabel: "Activism",
    accent: "#FF8DA1",
    title: "Celebrating changemakers: Tributes to lives that reveal what is possible",
    summary:
      "",
    dateLabel: "Forthcoming",
    readTime: "Essay",
    status: "coming-soon",
  },
];

export const NOTEBOOK_RESOURCES: NotebookResource[] = [
  {
    id: "impact-planning-guide",
    kind: "Guide",
    actionLabel: "Download",
    lenses: ["impact", "research"],
    title: "Research Impact Planning Guide",
    summary:
      "A practical tool for designing impact into research",
    status: "coming-soon",
    previewDetail:
      "A concise PDF guide covering stakeholder mapping, impact pathways, and evidencing change for grant proposals and research teams.",
  },
  {
    id: "public-engagement-checklist",
    kind: "Toolkit",
    actionLabel: "Download",
    lenses: ["research", "creativity", "impact"],
    title: "Ideas translation toolkit:",
    summary:
      " For navigating translational processes between ideas and change ",
    status: "coming-soon",
    previewDetail:
      "A one-page diagnostic checklist designed for researchers, practitioners, and civic leaders preparing a brief, workshop, or funding bid.",
  },
  {
    id: "rica-reading-list",
    kind: "Reading list",
    actionLabel: "Open",
    lenses: ["research", "impact", "creativity", "activism"],
    title: "Foundational RICA Reading List",
    summary:
      "Curated essays, books, and creative works across research, impact, creativity, and activism.",
    status: "coming-soon",
    previewDetail:
      "A living curated list spanning scholarship on governance, impact strategy, creative practice, and social movements.",
  },
];
