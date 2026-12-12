import { createFileRoute } from "@tanstack/react-router";
import { DocsPage } from "@/components/modules/DocsPage";

export const Route = createFileRoute("/docs")({
  head: () => ({
    meta: [
      { title: "Project Docs & Architecture | EduCareer AI" },
      { name: "description", content: "System architecture and AI workflow of EduCareer AI." },
      { property: "og:title", content: "Project Docs & Architecture | EduCareer AI" },
      { property: "og:description", content: "System architecture and AI workflow of EduCareer AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DocsPage,
});
