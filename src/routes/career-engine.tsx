import { createFileRoute } from "@tanstack/react-router";
import { CareerEnginePage } from "@/components/modules/CareerEnginePage";

export const Route = createFileRoute("/career-engine")({
  head: () => ({
    meta: [
      { title: "Career Recommendation Engine | EduCareer AI" },
      { name: "description", content: "Find matching careers with salary, demand trend and skill gaps." },
      { property: "og:title", content: "Career Recommendation Engine | EduCareer AI" },
      { property: "og:description", content: "Find matching careers with salary, demand trend and skill gaps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CareerEnginePage,
});
