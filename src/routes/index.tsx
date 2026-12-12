import { createFileRoute } from "@tanstack/react-router";
import { DashboardPage } from "@/components/modules/DashboardPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard | EduCareer AI" },
      { name: "description", content: "Your academic readiness, predicted GPA, ATS score and career match at a glance." },
      { property: "og:title", content: "Dashboard | EduCareer AI" },
      { property: "og:description", content: "Your academic readiness, predicted GPA, ATS score and career match at a glance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DashboardPage,
});
