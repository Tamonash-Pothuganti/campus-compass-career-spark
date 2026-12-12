import { createFileRoute } from "@tanstack/react-router";
import { InterviewPrepPage } from "@/components/modules/InterviewPrepPage";

export const Route = createFileRoute("/interview-prep")({
  head: () => ({
    meta: [
      { title: "AI Interview Preparation | EduCareer AI" },
      { name: "description", content: "Mock interviews with instant AI scoring and model answers." },
      { property: "og:title", content: "AI Interview Preparation | EduCareer AI" },
      { property: "og:description", content: "Mock interviews with instant AI scoring and model answers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InterviewPrepPage,
});
