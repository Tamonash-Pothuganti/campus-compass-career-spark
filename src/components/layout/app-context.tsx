import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Role } from "@/types";

interface CareerSelection { careerId: string; gaps: string[] }
interface AppState {
  role: Role;
  setRole: (r: Role) => void;
  dark: boolean;
  toggleDark: () => void;
  careerSelection: CareerSelection | null;
  setCareerSelection: (c: CareerSelection) => void;
}

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("student");
  const [dark, setDark] = useState(false);
  const [careerSelection, setSel] = useState<CareerSelection | null>(null);

  useEffect(() => {
    setDark(localStorage.getItem("ec-theme") === "dark");
    const r = localStorage.getItem("ec-role");
    if (r === "advisor" || r === "student") setRole(r);
    const c = localStorage.getItem("ec-career");
    if (c) setSel(JSON.parse(c) as CareerSelection);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <Ctx.Provider
      value={{
        role,
        setRole: (r) => { setRole(r); localStorage.setItem("ec-role", r); },
        dark,
        toggleDark: () => setDark((d) => { localStorage.setItem("ec-theme", d ? "light" : "dark"); return !d; }),
        careerSelection,
        setCareerSelection: (c) => { setSel(c); localStorage.setItem("ec-career", JSON.stringify(c)); },
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useApp() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp must be used inside AppProvider");
  return v;
}
