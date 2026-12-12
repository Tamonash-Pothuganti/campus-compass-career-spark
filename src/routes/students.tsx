import { createFileRoute } from "@tanstack/react-router";
import { StudentsPage } from "@/components/modules/StudentsPage";

export const Route = createFileRoute("/students")({
  head: () => ({
    meta: [
      { title: "Smart Student Management | EduCareer AI" },
      { name: "description", content: "Searchable student directory with attendance, marks and risk status." },
      { property: "og:title", content: "Smart Student Management | EduCareer AI" },
      { property: "og:description", content: "Searchable student directory with attendance, marks and risk status." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StudentsPage,
});
