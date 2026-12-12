import { createFileRoute } from "@tanstack/react-router";
import { AdmissionsPage } from "@/components/modules/AdmissionsPage";

export const Route = createFileRoute("/admissions")({
  head: () => ({
    meta: [
      { title: "AI Admission Assistant | EduCareer AI" },
      { name: "description", content: "Ranked Reach, Target and Safe university recommendations with admission odds and scholarships." },
      { property: "og:title", content: "AI Admission Assistant | EduCareer AI" },
      { property: "og:description", content: "Ranked Reach, Target and Safe university recommendations with admission odds and scholarships." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdmissionsPage,
});
