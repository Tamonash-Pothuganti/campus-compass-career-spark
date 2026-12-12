import { useState } from "react";
import { CheckCircle2, ChevronRight, MessagesSquare, Sparkles, Wand2, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PageHeader, ScoreRing } from "@/components/common/PageHeader";
import { interviewRoles, questions } from "@/data/interview";
import { evaluateAnswer } from "@/lib/ai-engine";
import type { InterviewType } from "@/types";

export function InterviewPrepPage() {
  const [role, setRole] = useState(interviewRoles[0] ?? "Software Engineer");
  const [type, setType] = useState<InterviewType>("Technical");
  const [difficulty, setDifficulty] = useState("All");
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState("");
  const [evalResult, setEval] = useState<ReturnType<typeof evaluateAnswer> | null>(null);
  const [scores, setScores] = useState<number[]>([]);

  const pool = questions.filter((q) => q.type === type && (difficulty === "All" || q.difficulty === difficulty));
  const q = pool[idx % Math.max(pool.length, 1)];
  const reset = () => { setIdx(0); setAnswer(""); setEval(null); setScores([]); };

  const simulate = () => {
    if (!q) return;
    const half = q.sample.split(" ").slice(0, Math.ceil(q.sample.split(" ").length * 0.55)).join(" ");
    setAnswer(`${half}. For example, when I built a project in college I applied this directly.`);
  };
  const submit = () => { if (!q) return; const r = evaluateAnswer(answer, q); setEval(r); setScores((s) => [...s, r.score]); };
  const next = () => { setIdx((i) => i + 1); setAnswer(""); setEval(null); };
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;

  return (
    <div>
      <PageHeader icon={MessagesSquare} title="AI Interview Preparation" description="Practise one question at a time and get instant AI feedback." />
      <Card className="mb-6">
        <CardContent className="grid gap-3 p-4 sm:grid-cols-4">
          <Select value={role} onValueChange={(v) => { setRole(v); reset(); }}><SelectTrigger aria-label="Role"><SelectValue /></SelectTrigger><SelectContent>{interviewRoles.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent></Select>
          <Select value={type} onValueChange={(v) => { setType(v as InterviewType); reset(); }}><SelectTrigger aria-label="Interview type"><SelectValue /></SelectTrigger><SelectContent>{["Technical", "Behavioral", "HR"].map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent></Select>
          <Select value={difficulty} onValueChange={(v) => { setDifficulty(v); reset(); }}><SelectTrigger aria-label="Difficulty"><SelectValue /></SelectTrigger><SelectContent>{["All", "Easy", "Medium", "Hard"].map((r) => <SelectItem key={r} value={r}>{r === "All" ? "All difficulties" : r}</SelectItem>)}</SelectContent></Select>
          <div className="flex items-center justify-end text-sm text-muted-foreground">Answered {scores.length} · Avg {avg}</div>
        </CardContent>
      </Card>
      {q && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <p className="text-xs text-muted-foreground">{role} · {q.type} · {q.difficulty} · Question {(idx % pool.length) + 1} of {pool.length}</p>
              <CardTitle className="text-lg">{q.question}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Textarea rows={8} placeholder="Type your answer here…" value={answer} onChange={(e) => setAnswer(e.target.value)} aria-label="Your answer" disabled={!!evalResult} />
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" onClick={simulate} disabled={!!evalResult}><Wand2 className="size-4" /> Simulate answer</Button>
                <Button onClick={submit} disabled={!answer.trim() || !!evalResult}><Sparkles className="size-4" /> Evaluate</Button>
                {evalResult && <Button variant="secondary" onClick={next}>Next question <ChevronRight className="size-4" /></Button>}
              </div>
            </CardContent>
          </Card>
          {evalResult ? (
            <Card>
              <CardHeader><CardTitle className="text-base">AI evaluation</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4"><ScoreRing value={evalResult.score} label="score" size={100} /><p className="text-sm text-muted-foreground">{evalResult.words} words · {evalResult.score >= 75 ? "Strong answer" : evalResult.score >= 50 ? "Good start — add depth" : "Needs more structure and key points"}</p></div>
                <div><p className="mb-1 text-sm font-semibold">Strengths</p><ul className="space-y-1">{evalResult.strengths.map((s) => <li key={s} className="flex gap-2 text-sm"><CheckCircle2 className="size-4 shrink-0 text-success" />{s}</li>)}</ul></div>
                {evalResult.missing.length > 0 && <div><p className="mb-1 text-sm font-semibold">Missing points</p><div className="flex flex-wrap gap-1.5">{evalResult.missing.map((m) => <span key={m} className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 text-xs text-destructive"><XCircle className="size-3" />{m}</span>)}</div></div>}
                <div><p className="mb-1 text-sm font-semibold">Model answer</p><p className="rounded-lg bg-muted p-3 text-sm">{q.sample}</p></div>
              </CardContent>
            </Card>
          ) : (
            <Card><CardContent className="flex h-full items-center justify-center p-10 text-center text-sm text-muted-foreground">Answer the question, then press Evaluate to get your score, strengths, missing points and a model answer.</CardContent></Card>
          )}
        </div>
      )}
    </div>
  );
}
