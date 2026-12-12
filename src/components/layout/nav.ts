import { LayoutDashboard, GraduationCap, Users, TrendingUp, FileSearch, Compass, Route, MessagesSquare, BookOpen } from "lucide-react";

export const navItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Admission Assistant", url: "/admissions", icon: GraduationCap },
  { title: "Student Management", url: "/students", icon: Users },
  { title: "Performance Prediction", url: "/performance", icon: TrendingUp },
  { title: "Resume Analyzer", url: "/resume-analyzer", icon: FileSearch },
  { title: "Career Engine", url: "/career-engine", icon: Compass },
  { title: "Learning Path", url: "/learning-path", icon: Route },
  { title: "Interview Prep", url: "/interview-prep", icon: MessagesSquare },
] as const;

export const docsItem = { title: "Docs & Architecture", url: "/docs", icon: BookOpen } as const;
