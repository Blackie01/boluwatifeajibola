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
    accent: "#F5B26B",
    glow: "rgba(245, 178, 107, 0.22)",
    borderTint: "rgba(245, 178, 107, 0.42)",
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
    accent: "#F5B26B",
    glow: "rgba(245, 178, 107, 0.22)",
    borderTint: "rgba(245, 178, 107, 0.42)",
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
    accent: "#F5B26B",
    glow: "rgba(245, 178, 107, 0.22)",
    borderTint: "rgba(245, 178, 107, 0.42)",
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
  { label: "Researchers", color: "#F5B26B" },
  { label: "Practitioners", color: "#F5B26B" },
  { label: "Creatives", color: "#F5B26B" },
  { label: "Policymakers", color: "#F5B26B" },
  { label: "Entrepreneurs", color: "#F5B26B" },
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
    title:
      "Some evidence fail to get to the people with the relevant lever to take action",
    tag: "Translation & Reach",
    accent: "#F5B26B",
    tintBg: "rgba(245, 178, 107, 0.09)",
  },
  {
    index: "03",
    title:
      "Creative work with potential to challenge assumptions often goes unrecognised",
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

export interface AfterEventArtifact {
  id: string;
  index: string;
  title: string;
  actionLabel: string;
  href: string;
  external?: boolean;
  detail: string;
}

export const AFTER_EVENT_ARTIFACTS: AfterEventArtifact[] = [
  {
    id: "recording",
    index: "01",
    title: "Recording",
    actionLabel: "Watch recording",
    href: "https://youtu.be/4DM20VVxW_s?si=zIepROymJD8BM_zY",
    external: true,
    detail: "Full video and audio capture from the inaugural session.",
  },
  {
    id: "reflections",
    index: "02",
    title: "Reflections",
    actionLabel: "Read reflections",
    href: "/rica-platform/notebook/reflections",
    detail:
      "Post-event essays and synthesis notes linked with The RICA Notebook.",
  },
  {
    id: "resources",
    index: "03",
    title: "Resources",
    actionLabel: "Explore resources",
    href: "/rica-platform/notebook#practical-resources",
    detail:
      "Reading lists, frameworks, and practical tools shared by speakers.",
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

export interface ReadingListItem {
  title: string;
  author: string;
}

export interface NotebookResource {
  id: string;
  kind: string;
  actionLabel: string;
  lenses: RicaLensId[];
  title: string;
  summary: string;
  status: "available" | "coming-soon";
  href?: string;
  readingList?: ReadingListItem[];
  previewDetail: string;
}

export const FEATURED_REFLECTION: NotebookReflection = {
  id: "how-do-you-create-research-impact-in-uncertain-times",
  lens: "impact",
  lensLabel: "Impact",
  accent: "#F5B26B",
  title: "How do you create research impact in uncertain times?",
  summary:
    "Whether as a box to tick, a section to complete in a funding application, a means or an end, ‘impact’ has a way of presenting itself.",
  dateLabel: "December 2026",
  readTime: "4 min read",
  status: "published",
  featured: true,
  pullQuote:
    "The future stares us in the face. It presents questions that research can help us understand, and choices that evidence can guide us through. ",
  previewParagraphs: [
    "Whether as a box to tick, a section to complete in a funding application, a means or an end, ‘impact’ has a way of presenting itself.",
    "Years invested in understanding societal problems, gathering evidence and imagining alternatives often reflect a quest for change. From posing questions to developing methodologies of inquiry, researchers work towards something: a contribution to how certain phenomena are understood, or an outcome with measurable, tangible benefits. For me, this possibility sits at the heart of impact: that what we learn might help someone live, act or think differently.",
    "Yet we live in interesting times, when the world in which we hope to make that difference keeps evolving.",
  ],
};

export const MORE_REFLECTIONS: NotebookReflection[] = [
  {
    id: "forthcoming-research",
    lens: "research",
    lensLabel: "Research",
    accent: "#93ADFF",
    title:
      '"Who research epp?" Prevailing assumptions about the value and future of academic research.',
    summary: "",
    dateLabel: "Forthcoming",
    readTime: "Essay",
    status: "coming-soon",
  },
  {
    id: "forthcoming-creativity",
    lens: "creativity",
    lensLabel: "Creativity",
    accent: "#C9A4FF",
    title:
      "What can music teach us about collaboration? A reflection on how music elements can be adapted to how we create meaningful outcomes",
    summary: "",
    dateLabel: "Forthcoming",
    readTime: "Essay",
    status: "coming-soon",
  },
  {
    id: "forthcoming-activism",
    lens: "activism",
    lensLabel: "Activism",
    accent: "#FF8DA1",
    title:
      "Celebrating changemakers: Tributes to lives that reveal what is possible",
    summary: "",
    dateLabel: "Forthcoming",
    readTime: "Essay",
    status: "coming-soon",
  },
];

export const NOTEBOOK_RESOURCES: NotebookResource[] = [
  {
    id: "impact-planning-guide",
    kind: "Resource",
    actionLabel: "Open Launchpad",
    lenses: ["impact", "research"],
    title: "RICA Idea Launchpad",
    summary: "Seven questions to help you move from idea to action.",
    status: "available",
    href: "/files/RICA-Idea-Launchpad-V1.pdf",
    previewDetail:
      "A concise PDF guide covering stakeholder mapping, impact pathways, and evidencing change for grant proposals and research teams.",
  },
  {
    id: "public-engagement-checklist",
    kind: "Guide",
    actionLabel: "Open Guide",
    lenses: ["research", "creativity", "impact"],
    title: "What to Expect on the Journey of an Idea",
    summary: "A visual guide to navigating the future of ideas.",
    status: "available",
    href: "/files/RICA-Journey-of-an-Idea-Flight.pdf",
    previewDetail:
      "A one-page diagnostic checklist designed for researchers, practitioners, and civic leaders preparing a brief, workshop, or funding bid.",
  },
  {
    id: "rica-reading-list",
    kind: "Reading list",
    actionLabel: "Open Reading List",
    lenses: ["research", "impact", "creativity", "activism"],
    title: "Foundational RICA Reading List",
    summary:
      "Here are a few recommended readings for anyone interested in making change happen.",
    status: "available",
    readingList: [
      {
        title: "How Change Happens (Second Edition)",
        author: "Duncan Green",
      },
      {
        title:
          "From Ideas to Impact: A Playbook for Influencing and Implementing Change in a Divided World",
        author: "Michael Sheldrick",
      },
    ],
    previewDetail:
      "A living curated list spanning scholarship on governance, impact strategy, creative practice, and social movements.",
  },
];
