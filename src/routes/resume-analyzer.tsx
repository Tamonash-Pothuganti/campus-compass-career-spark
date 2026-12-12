import { createFileRoute } from "@tanstack/react-router";
import { ResumeAnalyzerPage } from "@/components/modules/ResumeAnalyzerPage";

export const Route = createFileRoute("/resume-analyzer")({
  head: () => ({
    meta: [
      { title: "AI Resume Analyzer | EduCareer AI" },
      { name: "description", content: "ATS score, keyword gaps, bullet rewrites and formatting feedback." },
      { property: "og:title", content: "AI Resume Analyzer | EduCareer AI" },
      { property: "og:description", content: "ATS score, keyword gaps, bullet rewrites and formatting feedback." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResumeAnalyzerPage,
});
