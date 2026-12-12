import { useRef, useState } from "react";
import { ArrowRight, CheckCircle2, FileSearch, FileText, Upload, XCircle } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PageHeader, ScoreRing } from "@/components/common/PageHeader";
import { jobRoles, sampleResume } from "@/data/resume";
import { analyzeResume } from "@/lib/ai-engine";

export function ResumeAnalyzerPage() {
  const [role, setRole] = useState("Software Engineer");
  const [text, setText] = useState("");
  const [fileName, setFileName] = useState("");
  const [drag, setDrag] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof analyzeResume> | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const readFile = async (f: File) => {
    setFileName(f.name);
    if (f.type.startsWith("text") || f.name.endsWith(".txt") || f.name.endsWith(".md")) setText(await f.text());
    else { setText(sampleResume); toast.info("Binary files are simulated in the demo — using the parsed sample text."); }
  };
  const run = (t = text) => {
    if (!t) { toast.error("Upload a resume or load the sample first"); return; }
    setLoading(true);
    setTimeout(() => { setResult(analyzeResume(t, jobRoles[role] ?? [])); setLoading(false); }, 800);
  };

  return (
    <div>
      <PageHeader icon={FileSearch} title="AI Resume Analyzer" description="Check ATS compatibility against a target role." />
      <div className="grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        <Card>
          <CardContent className="space-y-4 p-5">
            <div
              onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={(e) => { e.preventDefault(); setDrag(false); const f = e.dataTransfer.files[0]; if (f) void readFile(f); }}
              onClick={() => inputRef.current?.click()}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition-colors ${drag ? "border-primary bg-secondary" : "hover:border-primary/50"}`}
            >
              <Upload className="size-8 text-primary" />
              <p className="mt-2 text-sm font-medium">Drag & drop your resume</p>
              <p className="text-xs text-muted-foreground">PDF, DOCX or TXT · or click to browse</p>
              <input ref={inputRef} type="file" accept=".pdf,.doc,.docx,.txt,.md" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void readFile(f); }} />
            </div>
            {fileName && <p className="flex items-center gap-2 text-sm"><FileText className="size-4" />{fileName}</p>}
            <Button variant="outline" className="w-full" onClick={() => { setText(sampleResume); setFileName("priya_nair_resume.pdf (sample)"); run(sampleResume); }}>Load Sample Resume</Button>
            <div>
              <p className="mb-1 text-sm font-medium">Target job role</p>
              <Select value={role} onValueChange={setRole}><SelectTrigger aria-label="Target job role"><SelectValue /></SelectTrigger><SelectContent>{Object.keys(jobRoles).map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent></Select>
            </div>
            <Button className="w-full" onClick={() => run()} disabled={loading}>{loading ? "Analysing…" : "Analyse resume"}</Button>
          </CardContent>
        </Card>
        {!result ? (
          <Card><CardContent className="p-10 text-center text-sm text-muted-foreground">Upload a resume or load the sample to see your ATS report.</CardContent></Card>
        ) : (
          <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-[auto_minmax(0,1fr)]">
              <Card><CardContent className="flex flex-col items-center p-6"><ScoreRing value={result.score} label="ATS score" size={140} /><p className="mt-2 text-xs text-muted-foreground">for {role}</p></CardContent></Card>
              <Card>
                <CardHeader><CardTitle className="text-base">Skills vs. keywords</CardTitle></CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                  <div><p className="mb-2 text-xs font-semibold uppercase text-success">Matched ({result.found.length})</p><div className="flex flex-wrap gap-1.5">{result.found.map((k) => <span key={k} className="rounded-full bg-success/15 px-2 py-0.5 text-xs text-success">{k}</span>)}</div></div>
                  <div><p className="mb-2 text-xs font-semibold uppercase text-destructive">Missing ({result.missing.length})</p><div className="flex flex-wrap gap-1.5">{result.missing.map((k) => <span key={k} className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs text-destructive">{k}</span>)}</div></div>
                </CardContent>
              </Card>
            </div>
            <Card>
              <CardHeader><CardTitle className="text-base">Bullet-point impact rewrites</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {result.rewrites.length === 0 && <p className="text-sm text-muted-foreground">Your bullets already use strong action verbs.</p>}
                {result.rewrites.map((r) => (
                  <div key={r.before} className="grid items-center gap-2 md:grid-cols-[1fr_auto_1fr]">
                    <p className="rounded-lg bg-destructive/10 p-3 text-sm"><span className="mb-1 block text-xs font-semibold text-destructive">Before</span>{r.before}</p>
                    <ArrowRight className="mx-auto size-4 text-muted-foreground" />
                    <p className="rounded-lg bg-success/10 p-3 text-sm"><span className="mb-1 block text-xs font-semibold text-success">After</span>{r.after}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="text-base">Formatting feedback</CardTitle></CardHeader>
              <CardContent><ul className="space-y-2">{result.formatting.map((f) => <li key={f.text} className="flex items-center gap-2 text-sm">{f.ok ? <CheckCircle2 className="size-4 shrink-0 text-success" /> : <XCircle className="size-4 shrink-0 text-destructive" />}{f.text}</li>)}</ul></CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
