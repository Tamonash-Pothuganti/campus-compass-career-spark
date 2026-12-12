import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Line, LineChart, ResponsiveContainer } from "recharts";
import { Compass, Route, Sun, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/common/PageHeader";
import { useApp } from "@/components/layout/app-context";
import { careers, skillOptions, strengthOptions, workStyleOptions } from "@/data/careers";
import { matchCareers, type CareerInput } from "@/lib/ai-engine";

function ChipGroup({ label, options, value, onChange }: { label: string; options: string[]; value: string[]; onChange: (v: string[]) => void }) {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value.includes(o);
          return <button key={o} type="button" aria-pressed={on} onClick={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])} className={`rounded-full border px-3 py-1 text-xs transition-colors ${on ? "border-primary bg-primary text-primary-foreground" : "hover:border-primary/50"}`}>{o}</button>;
        })}
      </div>
    </div>
  );
}

export function CareerEnginePage() {
  const [input, setInput] = useState<CareerInput>({ strengths: ["Mathematics", "Programming"], skills: ["Python", "SQL"], workStyles: ["Independent deep work"] });
  const [results, setResults] = useState<ReturnType<typeof matchCareers> | null>(null);
  const { setCareerSelection } = useApp();
  const navigate = useNavigate();

  return (
    <div>
      <PageHeader icon={Compass} title="Career Recommendation Engine" description="Tell us your strengths, skills and work style to see your best-fit careers." />
      <Card>
        <CardHeader><CardTitle className="text-base">Career assessment</CardTitle></CardHeader>
        <CardContent className="space-y-5">
          <ChipGroup label="Academic strengths" options={strengthOptions} value={input.strengths} onChange={(v) => setInput({ ...input, strengths: v })} />
          <ChipGroup label="Technical skills" options={skillOptions} value={input.skills} onChange={(v) => setInput({ ...input, skills: v })} />
          <ChipGroup label="Work-style preferences" options={workStyleOptions} value={input.workStyles} onChange={(v) => setInput({ ...input, workStyles: v })} />
          <Button onClick={() => setResults(matchCareers(input, careers).slice(0, 5))}>Find my career matches</Button>
        </CardContent>
      </Card>
      {results && (
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {results.map((r, i) => (
            <Card key={r.career.id} className={i === 0 ? "border-primary/60" : ""}>
              <CardContent className="space-y-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0"><p className="text-xs text-muted-foreground">#{i + 1} match</p><p className="text-lg font-semibold">{r.career.title}</p><p className="text-sm text-muted-foreground">{r.career.salary}</p></div>
                  <div className="shrink-0 text-right"><p className="text-2xl font-bold text-primary">{r.match}%</p><p className="text-xs text-muted-foreground">match</p></div>
                </div>
                <Progress value={r.match} className="h-1.5" />
                <div className="grid grid-cols-[minmax(0,1fr)_120px] items-center gap-3">
                  <p className="flex items-center gap-1 text-xs text-muted-foreground"><TrendingUp className="size-3.5 text-success" /> Market demand +{(r.career.demand.at(-1) ?? 0) - (r.career.demand[0] ?? 0)}% (2022–2026)</p>
                  <div className="h-10"><ResponsiveContainer width="100%" height="100%"><LineChart data={r.career.demand.map((d, j) => ({ j, d }))}><Line dataKey="d" stroke="var(--chart-5)" strokeWidth={2} dot={false} /></LineChart></ResponsiveContainer></div>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold">Skill gap</p>
                  <div className="flex flex-wrap gap-1.5">
                    {r.have.map((s) => <span key={s} className="rounded-full bg-success/15 px-2 py-0.5 text-xs text-success">✓ {s}</span>)}
                    {r.gaps.map((s) => <span key={s} className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">+ {s}</span>)}
                  </div>
                </div>
                <p className="flex gap-2 rounded-lg bg-muted/50 p-3 text-sm"><Sun className="size-4 shrink-0 text-warning" />{r.career.dayInLife}</p>
                <Button variant={i === 0 ? "default" : "outline"} size="sm" onClick={() => { setCareerSelection({ careerId: r.career.id, gaps: r.gaps }); void navigate({ to: "/learning-path" }); }}><Route className="size-4" /> Generate learning path</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
