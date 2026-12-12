import { useState } from "react";
import { Bot, CheckCircle2, GraduationCap, Send, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/common/PageHeader";
import { countries, majors, universities } from "@/data/universities";
import { recommendUniversities, type AdmissionInput } from "@/lib/ai-engine";
import type { UniRecommendation } from "@/types";

const docs = ["Statement of Purpose", "2 Letters of Recommendation", "Official transcripts", "Standardized test score report", "English proficiency (IELTS/TOEFL)", "Financial proof / bank statement", "Passport copy", "Resume / CV"];

export function AdmissionsPage() {
  const [form, setForm] = useState<AdmissionInput>({ gpa: 3.6, testScore: 1380, budget: 45000, major: "Computer Science", country: "Any" });
  const [messages, setMessages] = useState<{ from: "ai" | "user"; text: string }[]>([
    { from: "ai", text: "Hi! I'm your AI admission advisor. Share your GPA (out of 4.0), SAT/GRE-equivalent score, yearly budget and preferred major and country, then press Analyse." },
  ]);
  const [results, setResults] = useState<UniRecommendation[] | null>(null);
  const [thinking, setThinking] = useState(false);
  const [checked, setChecked] = useState<string[]>([]);

  const analyse = () => {
    setMessages((m) => [...m, { from: "user", text: `GPA ${form.gpa}, test ${form.testScore}, budget $${form.budget.toLocaleString()}/yr, ${form.major} in ${form.country === "Any" ? "any country" : form.country}.` }]);
    setThinking(true);
    setTimeout(() => {
      const r = recommendUniversities(form, universities);
      setResults(r);
      setThinking(false);
      const sch = r.filter((u) => u.scholarship).length;
      setMessages((m) => [...m, { from: "ai", text: r.length ? `I found ${r.length} universities: ${r.filter((u) => u.tier === "Reach").length} Reach, ${r.filter((u) => u.tier === "Target").length} Target and ${r.filter((u) => u.tier === "Safe").length} Safe. ${sch} offer scholarships you could apply for.` : "No matches within that budget and country. Try raising the budget or choosing 'Any' country." }]);
    }, 900);
  };

  const tiers: UniRecommendation["tier"][] = ["Reach", "Target", "Safe"];
  return (
    <div>
      <PageHeader icon={GraduationCap} title="AI Admission Assistant" description="Conversational advisor for university shortlisting." />
      <div className="grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        <Card className="flex flex-col">
          <CardHeader><CardTitle className="flex items-center gap-2 text-base"><Bot className="size-4 text-primary" /> Admission advisor</CardTitle></CardHeader>
          <CardContent className="flex flex-1 flex-col gap-4">
            <div className="max-h-64 space-y-3 overflow-y-auto rounded-lg bg-muted/50 p-3">
              {messages.map((m, i) => (
                <div key={i} className={`max-w-[90%] rounded-xl px-3 py-2 text-sm ${m.from === "ai" ? "bg-card border" : "ml-auto bg-primary text-primary-foreground"}`}>{m.text}</div>
              ))}
              {thinking && <div className="w-fit rounded-xl border bg-card px-3 py-2 text-sm text-muted-foreground"><Sparkles className="mr-1 inline size-3 animate-pulse" />Analysing profile…</div>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label htmlFor="gpa">GPA (4.0)</Label><Input id="gpa" type="number" step="0.1" min={0} max={4} value={form.gpa} onChange={(e) => setForm({ ...form, gpa: Number(e.target.value) })} /></div>
              <div><Label htmlFor="test">Test score</Label><Input id="test" type="number" value={form.testScore} onChange={(e) => setForm({ ...form, testScore: Number(e.target.value) })} /></div>
              <div className="col-span-2"><Label htmlFor="budget">Budget (USD / year)</Label><Input id="budget" type="number" step={1000} value={form.budget} onChange={(e) => setForm({ ...form, budget: Number(e.target.value) })} /></div>
              <div><Label>Major</Label>
                <Select value={form.major} onValueChange={(v) => setForm({ ...form, major: v })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{majors.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent></Select>
              </div>
              <div><Label>Country</Label>
                <Select value={form.country} onValueChange={(v) => setForm({ ...form, country: v })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Any">Any</SelectItem>{countries.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent></Select>
              </div>
            </div>
            <Button onClick={analyse} disabled={thinking}><Send className="size-4" /> Analyse my profile</Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {!results && <Card><CardContent className="p-10 text-center text-sm text-muted-foreground">Your ranked recommendations will appear here.</CardContent></Card>}
          {results && tiers.map((t) => {
            const list = results.filter((u) => u.tier === t);
            if (!list.length) return null;
            return (
              <div key={t}>
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">{t} schools</h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {list.map((u) => (
                    <Card key={u.name}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0"><p className="font-semibold">{u.name}</p><p className="text-xs text-muted-foreground">{u.country} · ${u.tuition.toLocaleString()}/yr · {u.acceptance}% acceptance</p></div>
                          <span className="shrink-0 text-lg font-bold text-primary">{u.probability}%</span>
                        </div>
                        <Progress value={u.probability} className="mt-3 h-1.5" />
                        <p className="mt-3 text-xs">{u.scholarship ? <span className="rounded-full bg-accent px-2 py-0.5 text-accent-foreground">🎓 {u.scholarship}</span> : <span className="text-muted-foreground">No major scholarship matched</span>}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
          {results && (
            <Card>
              <CardHeader><CardTitle className="text-base">Document checklist · {checked.length}/{docs.length}</CardTitle></CardHeader>
              <CardContent className="grid gap-2 sm:grid-cols-2">
                {docs.map((d) => (
                  <label key={d} className="flex items-center gap-2 text-sm">
                    <Checkbox checked={checked.includes(d)} onCheckedChange={(c) => setChecked((p) => (c ? [...p, d] : p.filter((x) => x !== d)))} />
                    <span className={checked.includes(d) ? "text-muted-foreground line-through" : ""}>{d}</span>
                    {checked.includes(d) && <CheckCircle2 className="size-3.5 text-success" />}
                  </label>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
