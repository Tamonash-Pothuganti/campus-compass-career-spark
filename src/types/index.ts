export type Role = "student" | "advisor";
export type RiskStatus = "On Track" | "Needs Attention" | "At Risk";

export interface Student {
  id: string;
  name: string;
  email: string;
  program: string;
  year: number;
  attendance: number;
  internalMarks: number;
  assignmentCompletion: number;
  gpa: number;
  semesters: { term: string; gpa: number }[];
  notes: string[];
}

export interface University {
  name: string;
  country: string;
  majors: string[];
  avgGpa: number;
  avgTest: number;
  tuition: number;
  acceptance: number;
  scholarship?: string;
}

export interface UniRecommendation extends University {
  probability: number;
  tier: "Reach" | "Target" | "Safe";
}

export interface Career {
  id: string;
  title: string;
  salary: string;
  demand: number[];
  skills: string[];
  strengths: string[];
  workStyles: string[];
  dayInLife: string;
}

export interface WeekPlan {
  week: number;
  title: string;
  topics: string[];
  hours: number;
  project: string;
}

export type InterviewType = "Technical" | "Behavioral" | "HR";
export interface InterviewQuestion {
  id: string;
  type: InterviewType;
  difficulty: "Easy" | "Medium" | "Hard";
  question: string;
  keyPoints: string[];
  sample: string;
}
