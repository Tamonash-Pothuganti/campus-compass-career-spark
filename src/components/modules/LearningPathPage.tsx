import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Clock, Hammer, Route } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PageHeader } from "@/components/common/PageHeader";
import { useApp } from "@/components/layout/app-context";
import { buildLearningPath, careers } from "@/data/careers";

export function LearningPathPage() {
  const { careerSelection, setCareerSelection } = useApp();
  const careerId = careerSelection?.careerId ?? "ml-engineer";
  const career = careers.find((c) => c.id === careerId) ?? careers[0]!;
  const gaps = careerSelection?.gaps ?? career.skills.slice(2);
  const plan = useMemo(() => buildLearningPath(career, gaps), [career, gaps]);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const tasks = plan.flatMap((w) => [...w.topics.map((t) => `${w.week}-${t}`), `${w.week}-project`]);
  const completed = tasks.filter((t) => done[`${careerId}:${t}`]).length;
  const pct = Math.round((completed / tasks.length) * 100);
  const toggle = (k: string) => setDone((d) => ({ ...d, [`${careerId}:${k}`]: !d[`${careerId}:${k}`] }));

  return (
    <div>
      <PageHeader icon={Route} title="Personalized Learning Path" description="Week-by-week roadmap generated from your target career and skill gaps." actions={
        <Select value={careerId} onValueChange={(v) => { const c = careers.find((x) => x.id === v); if (c) setCareerSelection({ careerId: v, gaps: c.skills }); }}>
          <SelectTrigger className="w-60" aria-label="Target career"><SelectValue /></SelectTrigger>
          <SelectContent>{careers.map((c) => <SelectItem key={c.id} value={c.id}>{c.title}</SelectItem>)}</SelectContent>
        </Select>
      } />
      <Card className="mb-6">
        <CardContent className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm"><span>Target: <b>{career.title}</b> · Gaps: {gaps.join(", ") || "none"}</span><span className="font-semibold">{pct}% complete ({completed}/{tasks.length})</span></div>
          <Progress value={pct} className="mt-3 h-2.5" />
          {!careerSelection && <p className="mt-3 text-xs text-muted-foreground">Tip: take the <Link to="/career-engine" className="text-primary underline">Career Engine</Link> assessment to personalise this path.</p>}
        </CardContent>
      </Card>
      <div className="relative space-y-4 border-l-2 border-border pl-6">
        {plan.map((w) => {
          const wTasks = [...w.topics.map((t) => `${w.week}-${t}`), `${w.week}-project`];
          const wDone = wTasks.every((t) => done[`${careerId}:${t}`]);
          return (
            <Card key={w.week} className="relative">
              <span className={`absolute -left-[35px] top-5 flex size-6 items-center justify-center rounded-full border-2 text-xs font-bold ${wDone ? "border-success bg-success text-primary-foreground" : "border-primary bg-background text-primary"}`}>{w.week}</span>
              <CardHeader className="pb-2"><CardTitle className="flex flex-wrap items-center justify-between gap-2 text-base"><span>Week {w.week}: {w.title}</span><span className="flex items-center gap-1 text-xs font-normal text-muted-foreground"><Clock className="size-3.5" />{w.hours} hrs</span></CardTitle></CardHeader>
              <CardContent className="space-y-2">
                {w.topics.map((t) => (
                  <label key={t} className="flex items-center gap-2 text-sm"><Checkbox checked={!!done[`${careerId}:${w.week}-${t}`]} onCheckedChange={() => toggle(`${w.week}-${t}`)} /><span className={done[`${careerId}:${w.week}-${t}`] ? "text-muted-foreground line-through" : ""}>{t}</span></label>
                ))}
                <label className="mt-2 flex items-center gap-2 rounded-lg bg-accent/60 p-2 text-sm"><Checkbox checked={!!done[`${careerId}:${w.week}-project`]} onCheckedChange={() => toggle(`${w.week}-project`)} /><Hammer className="size-4 text-accent-foreground" /><span>Mini-project: {w.project}</span></label>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
