import { BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/common/PageHeader";

const arch = `┌──────────────────────── Browser (React 19 + TanStack Router) ────────────────────────┐
│  Sidebar · TopBar (role switch, theme)  →  Module pages (src/components/modules)    │
│        │                                         │                                  │
│        ▼                                         ▼                                  │
│  AppContext (role, theme, career→path)    AI Engine (src/lib/ai-engine.ts)          │
│                                           ├─ predictPerformance  (weighted model)   │
│                                           ├─ recommendUniversities (prob. scoring)  │
│                                           ├─ analyzeResume  (keyword + heuristics)  │
│                                           ├─ matchCareers   (skill/strength fit)    │
│                                           └─ evaluateAnswer (key-point coverage)    │
│                                                  │                                  │
│                                          Mock data (src/data) · Types (src/types)   │
└──────────────────────────────────────────────────────────────────────────────────────┘
      SSR + server functions on TanStack Start (Cloudflare Workers) — ready for an LLM / DB layer`;

const flow = [
  ["Input", "Student enters profile data, uploads a resume, or answers an interview question."],
  ["Feature extraction", "Numbers are normalised to 0–100; text is tokenised and matched against role keyword sets."],
  ["Scoring model", "Transparent weighted models produce probabilities, grades, ATS and match scores."],
  ["Explainability", "Feature importance, matched vs missing keywords and skill gaps show why a result was given."],
  ["Recommendation", "Rule-based interventions, rewrites, learning paths and model answers turn scores into actions."],
];

export function DocsPage() {
  return (
    <div>
      <PageHeader icon={BookOpen} title="Project Docs & Architecture" description="System overview for evaluators and contributors." />
      <div className="space-y-6">
        <Card><CardHeader><CardTitle className="text-base">System architecture</CardTitle></CardHeader><CardContent><pre className="overflow-x-auto rounded-lg bg-muted p-4 text-xs leading-relaxed">{arch}</pre></CardContent></Card>
        <Card>
          <CardHeader><CardTitle className="text-base">AI workflow</CardTitle></CardHeader>
          <CardContent><ol className="grid gap-3 md:grid-cols-5">{flow.map(([t, d], i) => <li key={t} className="rounded-lg border p-3"><p className="text-xs font-semibold text-primary">Step {i + 1}</p><p className="font-medium">{t}</p><p className="mt-1 text-xs text-muted-foreground">{d}</p></li>)}</ol></CardContent>
        </Card>
        <div className="grid gap-6 md:grid-cols-2">
          <Card><CardHeader><CardTitle className="text-base">Repository structure</CardTitle></CardHeader><CardContent><pre className="text-xs leading-relaxed">{`src/
├─ routes/            thin route files (one per URL)
├─ components/
│  ├─ modules/        page-level module screens
│  ├─ layout/         sidebar, top bar, app context
│  ├─ common/         shared widgets (score ring, badges)
│  └─ ui/             shadcn/ui primitives
├─ lib/ai-engine.ts   AI simulation models
├─ data/              mock datasets
├─ types/             shared TypeScript types
└─ test/              vitest unit tests`}</pre></CardContent></Card>
          <Card><CardHeader><CardTitle className="text-base">Tech stack</CardTitle></CardHeader><CardContent><ul className="list-disc space-y-1 pl-5 text-sm"><li>React 19, TypeScript (strict), TanStack Start & Router</li><li>Tailwind CSS v4 with semantic design tokens, light/dark mode</li><li>shadcn/ui + Radix, lucide-react icons</li><li>Recharts for analytics</li><li>Vitest unit tests for every AI model</li><li>Upgrade path: swap engine functions for LLM-backed server functions</li></ul></CardContent></Card>
        </div>
      </div>
    </div>
  );
}
