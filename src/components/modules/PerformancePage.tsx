import { useState } from "react";
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Lightbulb, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { PageHeader } from "@/components/common/PageHeader";
import { predictPerformance, type PredictionInput } from "@/lib/ai-engine";

const sliders: { key: keyof PredictionInput; label: string; min: number; max: number; step: number; unit: string }[] = [
  { key: "attendance", label: "Attendance", min: 0, max: 100, step: 1, unit: "%" },
  { key: "studyHours", label: "Study hours / week", min: 0, max: 30, step: 1, unit: "h" },
  { key: "assignmentScore", label: "Assignment score", min: 0, max: 100, step: 1, unit: "%" },
  { key: "previousGpa", label: "Previous GPA", min: 0, max: 10, step: 0.1, unit: "/10" },
];
const colors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)"];

function RiskGauge({ value }: { value: number }) {
  const angle = -90 + (value / 100) * 180;
  const label = value < 30 ? "Low" : value < 60 ? "Moderate" : "High";
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 200 115" className="w-56">
        <defs><linearGradient id="risk" x1="0" x2="1"><stop offset="0%" stopColor="var(--success)" /><stop offset="50%" stopColor="var(--warning)" /><stop offset="100%" stopColor="var(--destructive)" /></linearGradient></defs>
        <path d="M 15 100 A 85 85 0 0 1 185 100" fill="none" stroke="url(#risk)" strokeWidth="16" strokeLinecap="round" />
        <g transform={`rotate(${angle} 100 100)`} style={{ transition: "transform .4s" }}><line x1="100" y1="100" x2="100" y2="30" stroke="var(--foreground)" strokeWidth="3" strokeLinecap="round" /></g>
        <circle cx="100" cy="100" r="6" fill="var(--foreground)" />
      </svg>
      <p className="text-2xl font-bold">{value}%</p>
      <p className="text-sm text-muted-foreground">{label} dropout / failure risk</p>
    </div>
  );
}

export function PerformancePage() {
  const [input, setInput] = useState<PredictionInput>({ attendance: 78, studyHours: 9, assignmentScore: 72, previousGpa: 7.2 });
  const r = predictPerformance(input);
  return (
    <div>
      <PageHeader icon={TrendingUp} title="Student Performance Prediction" description="Move the sliders to see how each factor changes the predicted outcome." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">What-if predictor</CardTitle></CardHeader>
          <CardContent className="space-y-6">
            {sliders.map((s) => (
              <div key={s.key}>
                <div className="mb-2 flex justify-between text-sm"><span>{s.label}</span><span className="font-semibold">{input[s.key]}{s.unit}</span></div>
                <Slider aria-label={s.label} min={s.min} max={s.max} step={s.step} value={[input[s.key]]} onValueChange={([v]) => setInput({ ...input, [s.key]: v ?? 0 })} />
              </div>
            ))}
          </CardContent>
        </Card>
        <div className="grid gap-6 sm:grid-cols-2">
          <Card><CardContent className="flex h-full flex-col items-center justify-center p-6 text-center">
            <p className="text-sm text-muted-foreground">Predicted final grade</p>
            <p className="mt-2 bg-gradient-primary bg-clip-text text-6xl font-extrabold text-transparent">{r.grade}</p>
            <p className="mt-2 text-sm">Predicted GPA <span className="font-semibold">{r.predictedGpa}/10</span></p>
            <p className="text-xs text-muted-foreground">Composite score {r.score}</p>
          </CardContent></Card>
          <Card><CardContent className="flex h-full items-center justify-center p-6"><RiskGauge value={r.risk} /></CardContent></Card>
        </div>
        <Card>
          <CardHeader><CardTitle className="text-base">Feature importance (contribution to score)</CardTitle></CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={r.importance} layout="vertical" margin={{ left: 20 }}>
                <XAxis type="number" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis type="category" dataKey="factor" stroke="var(--muted-foreground)" fontSize={12} width={90} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)" }} />
                <Bar dataKey="impact" radius={[0, 6, 6, 0]}>{r.importance.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}</Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2 text-base"><Lightbulb className="size-4 text-warning" /> Automated interventions</CardTitle></CardHeader>
          <CardContent><ul className="space-y-3">{r.interventions.map((t) => <li key={t} className="rounded-lg border-l-4 border-primary bg-muted/50 p-3 text-sm">{t}</li>)}</ul></CardContent>
        </Card>
      </div>
    </div>
  );
}
