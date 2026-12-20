import type { RicaLensId } from "@/components/rica/ricaData";

export type ReflectionTextSegment =
  | { type: "text"; value: string }
  | { type: "link"; label: string; href: string };

export type ReflectionBlock =
  | { type: "paragraph"; segments: ReflectionTextSegment[] }
  | { type: "heading"; text: string };

export interface ReflectionPost {
  id: string;
  title: string;
  author: string;
  lens: RicaLensId;
  lensLabel: string;
  accent: string;
  datePublished: string;
  dateLabel: string;
  readTime: string;
  image: string;
  imagePosition?: string;
  orientation: "landscape" | "portrait";
  pullQuote: string;
  introParagraphs: string[];
  blocks: ReflectionBlock[];
}

export const reflections: ReflectionPost[] = [
  {
    id: "how-do-you-create-research-impact-in-uncertain-times",
    title: "How do you create research impact in uncertain times?",
    author: "Bolu Ajibola",
    lens: "impact",
    lensLabel: "Impact",
    accent: "#F5B26B",
    datePublished: "2026-12-04",
    dateLabel: "4th December 2026",
    readTime: "4 min read",
    image: "/rica/research-impact-uncertain-times.jpg",
    imagePosition: "object-[center_78%]",
    orientation: "landscape",
    pullQuote:
      "The future stares us in the face. It presents questions that research can help us understand, and choices that evidence can guide us through.",
    introParagraphs: [
      "Whether as a box to tick, a section to complete in a funding application, a means or an end, ‘impact’ has a way of presenting itself.",
      "Years invested in understanding societal problems, gathering evidence and imagining alternatives often reflect a quest for change. From posing questions to developing methodologies of inquiry, researchers work towards something: a contribution to how certain phenomena are understood, or an outcome with measurable, tangible benefits. For me, this possibility sits at the heart of impact: that what we learn might help someone live, act or think differently.",
      "Yet we live in interesting times, when the world in which we hope to make that difference keeps evolving.",
    ],
    blocks: [
      {
        type: "paragraph",
        segments: [
          {
            type: "text",
            value:
              "Whether as a box to tick, a section to complete in a funding application, a means or an end, ‘impact’ has a way of presenting itself.",
          },
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            type: "text",
            value:
              "Years invested in understanding societal problems, gathering evidence and imagining alternatives often reflect a quest for change. From posing questions to developing methodologies of inquiry, researchers work towards something: a contribution to how certain phenomena are understood, or an outcome with measurable, tangible benefits. For me, this possibility sits at the heart of impact: that what we learn might help someone live, act or think differently.",
          },
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            type: "text",
            value:
              "Yet we live in interesting times, when the world in which we hope to make that difference keeps evolving.",
          },
        ],
      },
      {
        type: "paragraph",
        segments: [
          { type: "text", value: "The OECD’s " },
          {
            type: "link",
            label: "March 2026 figures",
            href: "https://www.oecd.org/en/data/insights/statistical-releases/2026/03/oecd-overall-rd-growth-stable-government-rd-budgets-decline-and-reorient-towards-defence.html",
          },
          {
            type: "text",
            value:
              " report declining government research and development budgets across its member countries in 2024, alongside a growing emphasis on defence. Its ",
          },
          {
            type: "link",
            label: "2025 Outlook",
            href: "https://www.oecd.org/en/publications/oecd-science-technology-and-innovation-outlook-2025_5fe57b90-en.html",
          },
          {
            type: "text",
            value:
              " describes geopolitical tensions, economic security concerns and disruptive technologies reshaping the landscape for research and innovation. Amid these shifts, artificial intelligence is unsettling familiar ideas about work and learning.",
          },
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            type: "text",
            value:
              "On the sidelines of these developments, for me, are questions about what research impact represents in times like these, and whether leaders and organisations have the will and capacity to act on evidence. Would we attain a point where research loses its lever to influence change? I believe not. Rather, I am of the view that the precarities of these times present opportunities for greater impact.",
          },
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            type: "text",
            value:
              "How should we design impactful research when the systems through which knowledge is produced and used are shifting? The future stares us in the face. It presents questions that research can help us understand, and choices that evidence can guide us through.",
          },
        ],
      },
      {
        type: "paragraph",
        segments: [{ type: "text", value: "I see four places to begin." }],
      },
      {
        type: "heading",
        text: "1. Reimagine how you do research",
      },
      {
        type: "paragraph",
        segments: [
          {
            type: "text",
            value:
              "The problems the world faces invite new models of collaborative and multidisciplinary inquiry. Collaboration should make room for more creative ways of producing knowledge. Storytelling, visual inquiry and participatory methodologies, for example, can uncover experiences that familiar approaches may miss.",
          },
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            type: "text",
            value:
              "Honesty, care and trust must also be the anchor of our inquiry. We should be clear about what our research can or cannot establish and take seriously the responsibilities that come with gathering the evidence of the intended and unintended outcomes that the research produces. These commitments can strengthen the relationships through which research becomes meaningful and useful.",
          },
        ],
      },
      {
        type: "heading",
        text: "2. Sometimes, follow the need, not the money",
      },
      {
        type: "paragraph",
        segments: [
          {
            type: "text",
            value:
              "Of course, what is research without the money that will fund it, or the people whose time, skill, and resources will be invested into it? If ideas are vehicles of possibility, money is the fuel. Hence, the constant temptation to follow the money, or for funding calls to be the main compass.",
          },
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            type: "text",
            value:
              "In my years in research management, I have often observed – and indeed advised – researchers to align their research questions with funders’ priorities. These interests may not be displayed prominently on funders’ websites, but a closer look can reveal where they intend to put their money.",
          },
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            type: "text",
            value:
              "Such alignment can enable valuable work. The question is whether the need continues to guide us when funding priorities shift to something or somewhere else.",
          },
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            type: "text",
            value:
              "Even if the funding cycle closes, the need does not necessarily close with it. Following the need means keeping the questions alive beyond even what the money can fund.",
          },
        ],
      },
      {
        type: "heading",
        text: "3. Hold an image of the future you want",
      },
      {
        type: "paragraph",
        segments: [
          {
            type: "text",
            value:
              "As a researcher, student, practitioner or policymaker, what future do you desire for yourself and the world around you? A fairer workplace? Stronger institutions? Healthier lives?",
          },
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            type: "text",
            value:
              "Defining that aspiration can give direction and purpose to your work. Then allow research and evidence to reshape your understanding and priorities. The future you desire can inspire your questions, while the evidence remains free to challenge your answers.",
          },
        ],
      },
      {
        type: "heading",
        text: "4. Find a seat in the room",
      },
      {
        type: "paragraph",
        segments: [
          {
            type: "text",
            value:
              "This might suggest a high-level seat of power, where decisions are made and destinies determined. But the room could be a local council meeting, a community organisation, a professional network or a neighbourhood gathering.",
          },
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            type: "text",
            value:
              "Pay attention to the interests on the table. Listen to what people need, and contribute where your research and evidence could help. Use your place to make room for others, particularly those affected by the decisions being discussed.",
          },
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            type: "text",
            value:
              "We should begin to shift from pursuing impact likely to make headlines. We can begin where we are: in our homes, communities and everyday spaces, where the influence of our work may make the quietest noise.",
          },
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            type: "text",
            value:
              "Creating research impact in uncertain times begins with reimagining how we ask and respond to pressing questions, centring care and honesty in that work, and taking responsibility for the part of the future we can help build, its scale notwithstanding.",
          },
        ],
      },
    ],
  },
];

export const getReflectionById = (id: string): ReflectionPost | undefined => {
  return reflections.find((reflection) => reflection.id === id);
};
