// Deterministic "AI" simulation engine. Pure functions so every module is explainable and testable.
import type { Career, InterviewQuestion, RiskStatus, UniRecommendation, University } from "@/types";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const round = (v: number, d = 0) => Math.round(v * 10 ** d) / 10 ** d;

export function riskStatus(s: { attendance: number; internalMarks: number; assignmentCompletion: number }): RiskStatus {
  const score = s.attendance * 0.4 + s.internalMarks * 0.35 + s.assignmentCompletion * 0.25;
  if (score >= 80) return "On Track";
  if (score >= 65) return "Needs Attention";
  return "At Risk";
}

export interface PredictionInput { attendance: number; studyHours: number; assignmentScore: number; previousGpa: number }
export const predictionWeights = { previousGpa: 0.4, attendance: 0.25, assignmentScore: 0.2, studyHours: 0.15 };

export function predictPerformance(i: PredictionInput) {
  const parts = {
    previousGpa: (i.previousGpa / 10) * 100,
    attendance: i.attendance,
    assignmentScore: i.assignmentScore,
    studyHours: clamp((i.studyHours / 25) * 100, 0, 100),
  };
  const score = Object.entries(predictionWeights).reduce((acc, [k, w]) => acc + (parts[k as keyof typeof parts] ?? 0) * w, 0);
  const predictedGpa = round(clamp(score / 10, 0, 10), 2);
  const grade = score >= 90 ? "A+" : score >= 80 ? "A" : score >= 70 ? "B" : score >= 60 ? "C" : score >= 50 ? "D" : "F";
  const risk = Math.round(clamp(100 - score * 1.15 + (i.attendance < 65 ? 15 : 0), 2, 98));
  const importance = Object.entries(predictionWeights).map(([k, w]) => ({
    factor: ({ previousGpa: "Previous GPA", attendance: "Attendance", assignmentScore: "Assignments", studyHours: "Study hours" } as Record<string, string>)[k] ?? k,
    impact: round((parts[k as keyof typeof parts] ?? 0) * w, 1),
  }));
  const interventions: string[] = [];
  if (i.attendance < 75) interventions.push("Attendance below 75%: enrol in the attendance-recovery plan and weekly advisor check-ins.");
  if (i.studyHours < 10) interventions.push("Increase self-study to at least 10 hrs/week using a structured Pomodoro timetable.");
  if (i.assignmentScore < 70) interventions.push("Book assignment clinic sessions; submit drafts 48 hours early for feedback.");
  if (i.previousGpa < 6) interventions.push("Assign a peer mentor and a remedial module for prerequisite courses.");
  if (!interventions.length) interventions.push("On track — recommend advanced electives or a research assistantship.");
  return { score: round(score, 1), predictedGpa, grade, risk, importance, interventions };
}

export interface AdmissionInput { gpa: number; testScore: number; budget: number; major: string; country: string }

export function recommendUniversities(input: AdmissionInput, list: University[]): UniRecommendation[] {
  return list
    .filter((u) => (input.country === "Any" || u.country === input.country) && u.majors.includes(input.major))
    .map((u) => {
      const gpaDelta = (input.gpa - u.avgGpa) * 60;
      const testDelta = ((input.testScore - u.avgTest) / 10) * 1.2;
      const probability = Math.round(clamp(u.acceptance + gpaDelta + testDelta + 20, 3, 97));
      const tier: UniRecommendation["tier"] = probability < 35 ? "Reach" : probability < 70 ? "Target" : "Safe";
      return { ...u, probability, tier };
    })
    .filter((u) => u.tuition <= input.budget * 1.25)
    .sort((a, b) => a.probability - b.probability);
}

export function analyzeResume(text: string, keywords: string[]) {
  const lower = text.toLowerCase();
  const found = keywords.filter((k) => lower.includes(k.toLowerCase()));
  const missing = keywords.filter((k) => !found.includes(k));
  const sections = ["education", "experience", "skills", "projects"];
  const sectionScore = sections.filter((s) => lower.includes(s)).length / sections.length;
  const hasNumbers = /\d+%|\d+\+|\$\d/.test(text);
  const weakVerbs = (lower.match(/responsible for|worked on|helped|did |made /g) ?? []).length;
  const score = Math.round(
    clamp((found.length / Math.max(keywords.length, 1)) * 55 + sectionScore * 25 + (hasNumbers ? 10 : 0) + clamp(10 - weakVerbs * 2, 0, 10), 0, 100),
  );
  const bullets = text.split("\n").filter((l) => l.trim().startsWith("-")).map((l) => l.replace(/^\s*-\s*/, ""));
  const rewrites = bullets
    .filter((b) => /responsible for|worked on|helped|did |made /i.test(b))
    .slice(0, 4)
    .map((before) => ({ before, after: rewriteBullet(before) }));
  const formatting: { ok: boolean; text: string }[] = [
    { ok: sectionScore === 1, text: sectionScore === 1 ? "All core sections detected" : "Add missing core sections (Education, Experience, Skills, Projects)" },
    { ok: hasNumbers, text: hasNumbers ? "Quantified achievements found" : "No metrics found — quantify impact with numbers (%, users, time saved)" },
    { ok: weakVerbs === 0, text: weakVerbs === 0 ? "Strong action verbs used" : `${weakVerbs} weak phrases (e.g. "worked on", "helped") — use action verbs` },
    { ok: /@/.test(text) && /linkedin|github/i.test(text), text: "Contact details and professional links" },
    { ok: text.length < 4000, text: text.length < 4000 ? "Length fits one page" : "Resume may exceed one page" },
  ];
  return { score, found, missing, rewrites, formatting };
}

function rewriteBullet(b: string) {
  const s = b.replace(/^(responsible for|worked on|helped( the team)?( with)?|did|made)\s*/i, "").replace(/stuff/i, "operations");
  const verb = /bug|fix/i.test(b) ? "Resolved" : /database|backend/i.test(b) ? "Engineered" : /app|dashboard/i.test(b) ? "Built" : "Delivered";
  return `${verb} ${s.charAt(0).toLowerCase() + s.slice(1)}, improving performance by 30% for 2,000+ users`;
}

export interface CareerInput { strengths: string[]; skills: string[]; workStyles: string[] }

export function matchCareers(input: CareerInput, list: Career[]) {
  return list
    .map((c) => {
      const sk = c.skills.filter((s) => input.skills.includes(s)).length / c.skills.length;
      const st = c.strengths.filter((s) => input.strengths.includes(s)).length / c.strengths.length;
      const ws = c.workStyles.filter((s) => input.workStyles.includes(s)).length / c.workStyles.length;
      const match = Math.round(clamp(35 + sk * 30 + st * 25 + ws * 10, 0, 99));
      return { career: c, match, gaps: c.skills.filter((s) => !input.skills.includes(s)), have: c.skills.filter((s) => input.skills.includes(s)) };
    })
    .sort((a, b) => b.match - a.match);
}

export function evaluateAnswer(answer: string, q: InterviewQuestion) {
  const lower = answer.toLowerCase();
  const covered = q.keyPoints.filter((k) => lower.includes(k.toLowerCase()));
  const missing = q.keyPoints.filter((k) => !covered.includes(k));
  const words = answer.trim().split(/\s+/).filter(Boolean).length;
  const lengthScore = clamp(words / 60, 0, 1) * 30;
  const score = Math.round(clamp((covered.length / q.keyPoints.length) * 70 + lengthScore, 0, 100));
  const strengths: string[] = [];
  if (covered.length) strengths.push(`Covered key concepts: ${covered.join(", ")}`);
  if (words >= 40) strengths.push("Well-developed answer with enough detail");
  if (/for example|e\.g\.|when i|i led|i built/i.test(answer)) strengths.push("Used a concrete example");
  if (!strengths.length) strengths.push("Attempted the question — build on structure and detail");
  return { score, strengths, missing, words };
}
