import RicaIdeasForumView from "@/components/rica/RicaIdeasForumView";
import { buildBreadcrumbJsonLd, PERSON_ID, SITE_URL } from "@/utils/seo";

const jsonLd = [
  buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "RICA Platform", path: "/rica-platform" },
    { name: "The RICA Ideas Forum", path: "/rica-platform/ideas-forum" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "The Inaugural RICA Ideas Forum — Beyond Ideas: Turning Knowledge into Change in an Uncertain World",
    description:
      "What does it take for promising ideas to become change when the conditions for producing, funding and using them are uncertain? Conversations across research, policy, practice and the arts.",
    startDate: "2026-12-17T12:00:00Z",
    endDate: "2026-12-17T13:15:00Z",
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "VirtualLocation",
      url: `${SITE_URL}/rica-platform/ideas-forum`,
    },
    image: `${SITE_URL}/speak/rica-forum.jpg`,
    organizer: { "@id": PERSON_ID },
    url: `${SITE_URL}/rica-platform/ideas-forum`,
  },
  {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Opening Statement by Bolu Ajibola | Inaugural RICA Ideas Forum 2026",
    description:
      "Opening statement from the Inaugural RICA Ideas Forum — Beyond Ideas: Turning Knowledge into Change in an Uncertain World.",
    thumbnailUrl: [
      "https://i.ytimg.com/vi/q8vyKcBX6xQ/hqdefault.jpg",
      `${SITE_URL}/speak/rica-forum.jpg`,
    ],
    uploadDate: "2026-12-17T12:00:00Z",
    embedUrl: "https://www.youtube.com/embed/q8vyKcBX6xQ",
    contentUrl: "https://www.youtube.com/watch?v=4DM20VVxW_s",
    author: { "@id": PERSON_ID },
  },
];

export default function RicaIdeasForumPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RicaIdeasForumView />
    </>
  );
}
