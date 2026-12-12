import { useMemo, useState } from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { Plus, Search, Users } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { PageHeader, RiskBadge } from "@/components/common/PageHeader";
import { initialStudents } from "@/data/students";
import { riskStatus } from "@/lib/ai-engine";
import type { Student } from "@/types";

export function StudentsPage() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [q, setQ] = useState("");
  const [risk, setRisk] = useState("all");
  const [program, setProgram] = useState("all");
  const [selected, setSelected] = useState<Student | null>(null);
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [draft, setDraft] = useState({ name: "", email: "", program: "B.Tech CSE", attendance: 85, internalMarks: 75, assignmentCompletion: 85 });

  const programs = [...new Set(students.map((s) => s.program))];
  const filtered = useMemo(() => students.filter((s) =>
    (s.name.toLowerCase().includes(q.toLowerCase()) || s.id.toLowerCase().includes(q.toLowerCase())) &&
    (risk === "all" || riskStatus(s) === risk) && (program === "all" || s.program === program)), [students, q, risk, program]);

  const add = () => {
    if (!draft.name.trim()) { toast.error("Please enter a name"); return; }
    const gpa = Math.round((draft.internalMarks / 10 - 0.3) * 10) / 10;
    const s: Student = { ...draft, id: `STU-${1001 + students.length}`, year: 1, gpa, semesters: [{ term: "Sem 1", gpa }], notes: ["New enrolment."] };
    setStudents([s, ...students]);
    setOpen(false);
    toast.success(`${s.name} added`);
    setDraft({ ...draft, name: "", email: "" });
  };

  const addNote = () => {
    if (!selected || !note.trim()) return;
    const upd = { ...selected, notes: [...selected.notes, note.trim()] };
    setStudents((all) => all.map((s) => (s.id === upd.id ? upd : s)));
    setSelected(upd);
    setNote("");
  };

  return (
    <div>
      <PageHeader icon={Users} title="Smart Student Management" description="Monitor engagement and flag students who need support." actions={<Button onClick={() => setOpen(true)}><Plus className="size-4" /> Add Student</Button>} />
      <Card>
        <CardContent className="p-4">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input placeholder="Search by name or ID" className="pl-9" value={q} onChange={(e) => setQ(e.target.value)} /></div>
            <Select value={risk} onValueChange={setRisk}><SelectTrigger className="sm:w-44" aria-label="Filter by risk"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All statuses</SelectItem><SelectItem value="On Track">On Track</SelectItem><SelectItem value="Needs Attention">Needs Attention</SelectItem><SelectItem value="At Risk">At Risk</SelectItem></SelectContent></Select>
            <Select value={program} onValueChange={setProgram}><SelectTrigger className="sm:w-44" aria-label="Filter by program"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All programs</SelectItem>{programs.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent></Select>
          </div>
          <Table>
            <TableHeader><TableRow><TableHead>Student</TableHead><TableHead>Program</TableHead><TableHead>Attendance</TableHead><TableHead>Internal marks</TableHead><TableHead>Assignments</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
            <TableBody>
              {filtered.map((s) => (
                <TableRow key={s.id} className="cursor-pointer" onClick={() => setSelected(s)}>
                  <TableCell><p className="font-medium">{s.name}</p><p className="text-xs text-muted-foreground">{s.id}</p></TableCell>
                  <TableCell>{s.program}</TableCell>
                  <TableCell><div className="flex items-center gap-2"><Progress value={s.attendance} className="h-1.5 w-16" />{s.attendance}%</div></TableCell>
                  <TableCell>{s.internalMarks}/100</TableCell>
                  <TableCell>{s.assignmentCompletion}%</TableCell>
                  <TableCell><RiskBadge status={riskStatus(s)} /></TableCell>
                </TableRow>
              ))}
              {!filtered.length && <TableRow><TableCell colSpan={6} className="py-8 text-center text-muted-foreground">No students match these filters.</TableCell></TableRow>}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
          {selected && (
            <>
              <SheetHeader><SheetTitle>{selected.name}</SheetTitle><SheetDescription>{selected.id} · {selected.program} · Year {selected.year} · {selected.email}</SheetDescription></SheetHeader>
              <div className="space-y-6 px-4 pb-6">
                <div className="flex items-center gap-2"><RiskBadge status={riskStatus(selected)} /><span className="text-sm text-muted-foreground">Current GPA {selected.gpa}/10</span></div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[["Attendance", `${selected.attendance}%`], ["Marks", `${selected.internalMarks}`], ["Assignments", `${selected.assignmentCompletion}%`]].map(([l, v]) => (
                    <div key={l} className="rounded-lg border p-3"><p className="text-lg font-bold">{v}</p><p className="text-xs text-muted-foreground">{l}</p></div>
                  ))}
                </div>
                <div>
                  <p className="mb-2 text-sm font-semibold">Semester progress</p>
                  <div className="h-48"><ResponsiveContainer width="100%" height="100%"><LineChart data={selected.semesters}><CartesianGrid strokeDasharray="3 3" stroke="var(--border)" /><XAxis dataKey="term" fontSize={12} stroke="var(--muted-foreground)" /><YAxis domain={[0, 10]} fontSize={12} stroke="var(--muted-foreground)" /><Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)" }} /><Line dataKey="gpa" stroke="var(--chart-1)" strokeWidth={2} /></LineChart></ResponsiveContainer></div>
                </div>
                <div>
                  <p className="mb-2 text-sm font-semibold">Advisor notes</p>
                  <ul className="space-y-2">{selected.notes.map((n, i) => <li key={i} className="rounded-lg bg-muted p-2 text-sm">{n}</li>)}</ul>
                  <Textarea className="mt-3" placeholder="Add a note…" value={note} onChange={(e) => setNote(e.target.value)} />
                  <Button size="sm" className="mt-2" onClick={addNote}>Save note</Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Add Student</DialogTitle></DialogHeader>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2"><Label htmlFor="sn">Full name</Label><Input id="sn" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></div>
            <div className="sm:col-span-2"><Label htmlFor="se">Email</Label><Input id="se" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} /></div>
            <div className="sm:col-span-2"><Label htmlFor="sp">Program</Label><Input id="sp" value={draft.program} onChange={(e) => setDraft({ ...draft, program: e.target.value })} /></div>
            <div><Label htmlFor="sa">Attendance %</Label><Input id="sa" type="number" value={draft.attendance} onChange={(e) => setDraft({ ...draft, attendance: Number(e.target.value) })} /></div>
            <div><Label htmlFor="sm">Internal marks</Label><Input id="sm" type="number" value={draft.internalMarks} onChange={(e) => setDraft({ ...draft, internalMarks: Number(e.target.value) })} /></div>
            <div className="sm:col-span-2"><Label htmlFor="sc">Assignment completion %</Label><Input id="sc" type="number" value={draft.assignmentCompletion} onChange={(e) => setDraft({ ...draft, assignmentCompletion: Number(e.target.value) })} /></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={add}>Add student</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
