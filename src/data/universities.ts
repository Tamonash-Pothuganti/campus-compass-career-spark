import type { University } from "@/types";

export const universities: University[] = [
  { name: "Stanford University", country: "USA", majors: ["Computer Science", "Data Science", "Business"], avgGpa: 3.95, avgTest: 1540, tuition: 62000, acceptance: 4, scholarship: "Knight-Hennessy Scholars" },
  { name: "Carnegie Mellon University", country: "USA", majors: ["Computer Science", "Data Science", "Design"], avgGpa: 3.85, avgTest: 1520, tuition: 61000, acceptance: 11, scholarship: "CMU Presidential Fellowship" },
  { name: "University of Illinois Urbana-Champaign", country: "USA", majors: ["Computer Science", "Engineering", "Data Science"], avgGpa: 3.7, avgTest: 1440, tuition: 38000, acceptance: 45, scholarship: "Grainger Engineering Award" },
  { name: "Arizona State University", country: "USA", majors: ["Computer Science", "Business", "Design", "Engineering"], avgGpa: 3.4, avgTest: 1260, tuition: 32000, acceptance: 88, scholarship: "New American University Scholarship" },
  { name: "University of Toronto", country: "Canada", majors: ["Computer Science", "Engineering", "Business"], avgGpa: 3.8, avgTest: 1450, tuition: 45000, acceptance: 43, scholarship: "Lester B. Pearson Scholarship" },
  { name: "University of Waterloo", country: "Canada", majors: ["Computer Science", "Engineering", "Data Science"], avgGpa: 3.75, avgTest: 1430, tuition: 42000, acceptance: 53, scholarship: "International Master's Award" },
  { name: "Simon Fraser University", country: "Canada", majors: ["Computer Science", "Business", "Design"], avgGpa: 3.3, avgTest: 1250, tuition: 30000, acceptance: 82 },
  { name: "University of Oxford", country: "UK", majors: ["Computer Science", "Business", "Engineering"], avgGpa: 3.9, avgTest: 1510, tuition: 48000, acceptance: 15, scholarship: "Rhodes Scholarship" },
  { name: "University of Manchester", country: "UK", majors: ["Computer Science", "Data Science", "Business", "Engineering"], avgGpa: 3.5, avgTest: 1350, tuition: 33000, acceptance: 56, scholarship: "Global Futures Scholarship" },
  { name: "TU Munich", country: "Germany", majors: ["Computer Science", "Engineering", "Data Science"], avgGpa: 3.6, avgTest: 1400, tuition: 4000, acceptance: 30, scholarship: "DAAD Scholarship" },
  { name: "RWTH Aachen", country: "Germany", majors: ["Engineering", "Computer Science"], avgGpa: 3.4, avgTest: 1300, tuition: 3000, acceptance: 60 },
  { name: "National University of Singapore", country: "Singapore", majors: ["Computer Science", "Business", "Data Science", "Engineering"], avgGpa: 3.85, avgTest: 1480, tuition: 30000, acceptance: 8, scholarship: "ASEAN Undergraduate Scholarship" },
];

export const majors = ["Computer Science", "Data Science", "Engineering", "Business", "Design"];
export const countries = ["USA", "Canada", "UK", "Germany", "Singapore"];
