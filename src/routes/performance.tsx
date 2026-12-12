import { createFileRoute } from "@tanstack/react-router";
import { PerformancePage } from "@/components/modules/PerformancePage";

export const Route = createFileRoute("/performance")({
  head: () => ({
    meta: [
      { title: "Student Performance Prediction | EduCareer AI" },
      { name: "description", content: "What-if grade predictor with risk gauge, feature importance and interventions." },
      { property: "og:title", content: "Student Performance Prediction | EduCareer AI" },
      { property: "og:description", content: "What-if grade predictor with risk gauge, feature importance and interventions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PerformancePage,
});
