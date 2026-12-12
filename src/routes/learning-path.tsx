import { createFileRoute } from "@tanstack/react-router";
import { LearningPathPage } from "@/components/modules/LearningPathPage";

export const Route = createFileRoute("/learning-path")({
  head: () => ({
    meta: [
      { title: "Personalized Learning Path | EduCareer AI" },
      { name: "description", content: "An 8-week roadmap built from your target career and skill gaps." },
      { property: "og:title", content: "Personalized Learning Path | EduCareer AI" },
      { property: "og:description", content: "An 8-week roadmap built from your target career and skill gaps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LearningPathPage,
});
