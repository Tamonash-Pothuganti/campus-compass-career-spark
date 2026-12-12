import { Link } from "@tanstack/react-router";
import { Area, ComposedChart, CartesianGrid, Line, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts";
import { ArrowRight, Award, FileCheck2, Gauge, LayoutDashboard, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/common/PageHeader";
import { navItems } from "@/components/layout/nav";
import { useApp } from "@/components/layout/app-context";
import { initialStudents } from "@/data/students";
import { riskStatus } from "@/lib/ai-engine";

const trend = [
  { month: "Jul", readiness: 58, attendance: 82, gpa: 7.1 },
  { month: "Aug", readiness: 62, attendance: 85, gpa: 7.3 },
  { month: "Sep", readiness: 66, attendance: 84, gpa: 7.4 },
  { month: "Oct", readiness: 71, attendance: 88, gpa: 7.8 },
  { month: "Nov", readiness: 75, attendance: 90, gpa: 8.0 },
  { month: "Dec", readiness: 78, attendance: 91, gpa: 8.2 },
];

const studentKpis = [
  { label: "Academic Readiness Score", value: "78", unit: "/100", delta: "+4 this month", icon: Gauge },
  { label: "Predicted GPA", value: "8.2", unit: "/10", delta: "+0.2 vs last term", icon: Award },
  { label: "Resume ATS Score", value: "72", unit: "/100", delta: "6 keywords missing", icon: FileCheck2 },
  { label: "Career Match Rate", value: "91", unit: "%", delta: "ML Engineer", icon: Target },
];

export function DashboardPage() {
  const { role } = useApp();
  const atRisk = initialStudents.filter((s) => riskStatus(s) === "At Risk").length;
  const kpis = role === "student" ? studentKpis : [
    { label: "Cohort Readiness", value: "74", unit: "/100", delta: `${initialStudents.length} students`, icon: Gauge },
    { label: "Avg Predicted GPA", value: "7.6", unit: "/10", delta: "+0.3 vs last term", icon: Award },
    { label: "Avg Resume ATS", value: "68", unit: "/100", delta: "Across 212 resumes", icon: FileCheck2 },
    { label: "Students At Risk", value: String(atRisk), unit: "", delta: "Need intervention", icon: Target },
  ];
  return (
    <div>
      <PageHeader icon={LayoutDashboard} title="Dashboard Overview" description={role === "student" ? "Your AI-powered education and career snapshot." : "Cohort-level intelligence for advisors."} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{k.label}</p>
                <k.icon className="size-4 text-primary" />
              </div>
              <p className="mt-2 text-3xl font-bold">{k.value}<span className="text-base font-medium text-muted-foreground">{k.unit}</span></p>
              <p className="mt-1 text-xs text-muted-foreground">{k.delta}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="mt-6">
        <CardHeader><CardTitle className="text-base">Performance trend</CardTitle></CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={trend}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.35} /><stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
              <Legend />
              <Area type="monotone" dataKey="readiness" name="Readiness" stroke="var(--chart-1)" fill="url(#g1)" strokeWidth={2} />
              <Line type="monotone" dataKey="attendance" name="Attendance %" stroke="var(--chart-2)" strokeWidth={2} />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <h2 className="mb-3 mt-8 text-lg font-semibold">Quick actions</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {navItems.slice(1).map((n) => (
          <Link key={n.url} to={n.url} className="group rounded-xl border bg-card p-4 transition-colors hover:border-primary/50">
            <n.icon className="size-5 text-primary" />
            <p className="mt-3 font-medium">{n.title}</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">Open module <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" /></p>
          </Link>
        ))}
      </div>
    </div>
  );
}
