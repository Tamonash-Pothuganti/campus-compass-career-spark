import { describe, expect, it } from "vitest";
import { analyzeResume, evaluateAnswer, matchCareers, predictPerformance, recommendUniversities, riskStatus } from "@/lib/ai-engine";
import { universities } from "@/data/universities";
import { careers } from "@/data/careers";
import { questions } from "@/data/interview";

describe("ai engine", () => {
  it("classifies risk", () => {
    expect(riskStatus({ attendance: 95, internalMarks: 90, assignmentCompletion: 95 })).toBe("On Track");
    expect(riskStatus({ attendance: 50, internalMarks: 45, assignmentCompletion: 40 })).toBe("At Risk");
  });
  it("higher inputs predict higher GPA and lower risk", () => {
    const lo = predictPerformance({ attendance: 50, studyHours: 3, assignmentScore: 40, previousGpa: 5 });
    const hi = predictPerformance({ attendance: 95, studyHours: 20, assignmentScore: 95, previousGpa: 9 });
    expect(hi.predictedGpa).toBeGreaterThan(lo.predictedGpa);
    expect(hi.risk).toBeLessThan(lo.risk);
  });
  it("filters universities by country and major", () => {
    const r = recommendUniversities({ gpa: 3.7, testScore: 1400, budget: 70000, major: "Computer Science", country: "Canada" }, universities);
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((u) => u.country === "Canada")).toBe(true);
  });
  it("resume keyword coverage raises the score", () => {
    const kw = ["React", "SQL"];
    expect(analyzeResume("Skills: React SQL Education Experience Projects", kw).score).toBeGreaterThan(analyzeResume("Hello", kw).score);
  });
  it("ranks matching career first", () => {
    const r = matchCareers({ strengths: ["Mathematics", "Statistics"], skills: ["Python", "Machine Learning", "SQL"], workStyles: [] }, careers);
    expect(r[0]?.career.id).toBe("ml-engineer");
  });
  it("interview answer with key points scores higher", () => {
    const q = questions[0]!;
    expect(evaluateAnswer(q.sample, q).score).toBeGreaterThan(evaluateAnswer("not sure", q).score);
  });
});
