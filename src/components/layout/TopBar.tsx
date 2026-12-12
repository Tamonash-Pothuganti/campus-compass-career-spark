import { Moon, Sun, UserRound, ShieldCheck } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useApp } from "./app-context";

export function TopBar() {
  const { role, setRole, dark, toggleDark } = useApp();
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b bg-background/80 px-3 backdrop-blur-sm">
      <SidebarTrigger />
      <div className="min-w-0 flex-1 truncate text-sm text-muted-foreground">
        {role === "student" ? "Welcome back, Priya 👋" : "Advisor console — Dr. Mehta"}
      </div>
      <ToggleGroup type="single" value={role} onValueChange={(v) => v && setRole(v as "student" | "advisor")} variant="outline" size="sm">
        <ToggleGroupItem value="student" aria-label="Student view"><UserRound className="size-4" /><span className="hidden sm:inline">Student</span></ToggleGroupItem>
        <ToggleGroupItem value="advisor" aria-label="Admin / Advisor view"><ShieldCheck className="size-4" /><span className="hidden sm:inline">Admin / Advisor</span></ToggleGroupItem>
      </ToggleGroup>
      <Button variant="ghost" size="icon" onClick={toggleDark} aria-label="Toggle dark mode">
        {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </Button>
    </header>
  );
}
