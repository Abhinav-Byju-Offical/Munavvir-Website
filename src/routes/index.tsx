import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Muhammed Munavvir | Personal Portfolio" },
      {
        name: "description",
        content:
          "Explore the learning journey, interests, and achievements of Muhammed Munavvir V.M.",
      },
      { property: "og:title", content: "Muhammed Munavvir | Personal Portfolio" },
      {
        property: "og:description",
        content:
          "A personal portfolio sharing Muhammed Munavvir’s education, interests, and journey of growth.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Portfolio />;
}
