import type { Career, WeekPlan } from "@/types";

export const strengthOptions = ["Mathematics", "Programming", "Statistics", "Communication", "Visual Design", "Problem Solving", "Research", "Leadership"];
export const skillOptions = ["Python", "JavaScript", "React", "SQL", "Machine Learning", "Cloud (AWS)", "Figma", "Data Visualization", "Linux", "Docker", "Excel", "Product Analytics"];
export const workStyleOptions = ["Independent deep work", "Team collaboration", "Client-facing", "Fast-paced startup", "Structured enterprise", "Creative exploration"];

export const careers: Career[] = [
  { id: "ml-engineer", title: "Machine Learning Engineer", salary: "$120k – $185k", demand: [62, 70, 78, 86, 94], skills: ["Python", "Machine Learning", "SQL", "Docker", "Cloud (AWS)", "Linux"], strengths: ["Mathematics", "Programming", "Statistics", "Research"], workStyles: ["Independent deep work", "Fast-paced startup"], dayInLife: "Morning stand-up, then training and evaluating models, tuning data pipelines, and pairing with product to ship a model behind an API." },
  { id: "data-analyst", title: "Data Analyst", salary: "$70k – $110k", demand: [70, 73, 77, 80, 83], skills: ["SQL", "Excel", "Python", "Data Visualization", "Product Analytics"], strengths: ["Statistics", "Communication", "Problem Solving"], workStyles: ["Team collaboration", "Structured enterprise"], dayInLife: "Writing SQL to answer business questions, building dashboards, and presenting insights to stakeholders in weekly reviews." },
  { id: "frontend-dev", title: "Frontend Developer", salary: "$85k – $140k", demand: [75, 76, 79, 81, 84], skills: ["JavaScript", "React", "Figma", "Docker"], strengths: ["Programming", "Visual Design", "Problem Solving"], workStyles: ["Team collaboration", "Fast-paced startup", "Creative exploration"], dayInLife: "Turning designs into accessible interfaces, reviewing pull requests, and polishing performance with designers and backend engineers." },
  { id: "cloud-engineer", title: "Cloud / DevOps Engineer", salary: "$110k – $170k", demand: [65, 72, 80, 85, 90], skills: ["Linux", "Docker", "Cloud (AWS)", "Python"], strengths: ["Problem Solving", "Programming"], workStyles: ["Structured enterprise", "Independent deep work"], dayInLife: "Automating infrastructure, monitoring reliability, handling incidents, and improving CI/CD pipelines for dev teams." },
  { id: "product-manager", title: "Product Manager", salary: "$100k – $165k", demand: [68, 70, 74, 77, 80], skills: ["Product Analytics", "SQL", "Figma", "Excel"], strengths: ["Communication", "Leadership", "Problem Solving"], workStyles: ["Client-facing", "Team collaboration", "Fast-paced startup"], dayInLife: "Talking to users, prioritising the roadmap, writing specs, and aligning engineering, design and business on outcomes." },
  { id: "ux-designer", title: "UX / Product Designer", salary: "$80k – $135k", demand: [60, 63, 66, 70, 73], skills: ["Figma", "Product Analytics", "JavaScript"], strengths: ["Visual Design", "Research", "Communication"], workStyles: ["Creative exploration", "Team collaboration"], dayInLife: "Running user interviews, sketching flows, prototyping in Figma, and testing designs with real users." },
];

const topicBank: Record<string, { topics: string[]; project: string }> = {
  Python: { topics: ["Python syntax & data structures", "Functions, modules, virtualenvs"], project: "Build a CLI expense tracker" },
  "Machine Learning": { topics: ["Supervised learning & scikit-learn", "Model evaluation & cross-validation"], project: "Train a student-grade predictor" },
  SQL: { topics: ["SELECT, JOINs, GROUP BY", "Window functions & CTEs"], project: "Analyse a university admissions dataset" },
  Docker: { topics: ["Images, containers, Dockerfiles", "Docker Compose"], project: "Containerise a Flask API" },
  "Cloud (AWS)": { topics: ["EC2, S3, IAM basics", "Serverless with Lambda"], project: "Deploy an API to AWS Lambda" },
  Linux: { topics: ["Shell navigation & permissions", "Bash scripting"], project: "Write a log-rotation script" },
  JavaScript: { topics: ["ES2023 fundamentals", "Async/await & fetch"], project: "Build a weather widget" },
  React: { topics: ["Components, props, state", "Hooks & data fetching"], project: "Build a course-catalog SPA" },
  Figma: { topics: ["Frames, auto-layout, components", "Prototyping"], project: "Design a mobile onboarding flow" },
  "Data Visualization": { topics: ["Chart selection principles", "Dashboards with Recharts/Tableau"], project: "Create a KPI dashboard" },
  Excel: { topics: ["Pivot tables & lookups", "Financial modelling basics"], project: "Model a scholarship budget" },
  "Product Analytics": { topics: ["Funnels, cohorts, retention", "A/B testing fundamentals"], project: "Write a feature impact report" },
};

export function buildLearningPath(career: Career, gaps: string[]): WeekPlan[] {
  const focus = gaps.length ? gaps : career.skills;
  const weeks: WeekPlan[] = [];
  for (let w = 1; w <= 8; w++) {
    if (w === 8) {
      weeks.push({ week: 8, title: `Capstone: ${career.title} portfolio`, topics: ["Integrate everything into one project", "Write a README & demo video", "Mock interview review"], hours: 14, project: `Ship a portfolio project for ${career.title} roles` });
      continue;
    }
    const skill = focus[(w - 1) % focus.length] ?? "Python";
    const bank = topicBank[skill] ?? { topics: [`${skill} fundamentals`, `${skill} applied practice`], project: `Mini project using ${skill}` };
    const advanced = w > focus.length;
    weeks.push({
      week: w,
      title: advanced ? `${skill}: advanced practice` : `${skill} foundations`,
      topics: advanced ? [...bank.topics.map((t) => `${t} (deep dive)`), "Peer code review"] : bank.topics,
      hours: advanced ? 10 : 8,
      project: advanced ? `${bank.project} — v2 with tests` : bank.project,
    });
  }
  return weeks;
}
