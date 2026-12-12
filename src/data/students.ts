import type { Student } from "@/types";

const names = ["Aarav Sharma","Priya Nair","Liam Chen","Sofia Martinez","Rohan Gupta","Emma Wilson","Kabir Singh","Ananya Rao","Noah Kim","Isha Patel","Lucas Brown","Meera Iyer"];
const programs = ["B.Tech CSE","B.Sc Data Science","BBA","B.Tech ECE","B.Des"];

export const initialStudents: Student[] = names.map((name, i) => {
  const attendance = [94, 72, 88, 61, 97, 79, 55, 91, 84, 68, 90, 76][i] ?? 80;
  const internalMarks = [86, 64, 78, 52, 92, 70, 48, 88, 75, 60, 83, 66][i] ?? 70;
  const assignmentCompletion = [98, 70, 90, 58, 100, 80, 45, 95, 85, 65, 92, 74][i] ?? 80;
  const gpa = Math.round((internalMarks / 10) * 10) / 10 - 0.3;
  return {
    id: `STU-${1001 + i}`,
    name,
    email: name.toLowerCase().replace(" ", ".") + "@campus.edu",
    program: programs[i % programs.length] ?? "B.Tech CSE",
    year: (i % 4) + 1,
    attendance,
    internalMarks,
    assignmentCompletion,
    gpa: Math.round(gpa * 10) / 10,
    semesters: [1, 2, 3, 4].map((s) => ({ term: `Sem ${s}`, gpa: Math.round((gpa - 0.4 + s * 0.15 + ((i + s) % 3) * 0.1) * 10) / 10 })),
    notes: attendance < 70 ? ["Missed 3 consecutive labs — follow-up scheduled.", "Referred to peer mentoring."] : ["Consistent performer.", "Interested in research internships."],
  };
});
