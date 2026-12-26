"use client";
import { createContext, useContext, useState, useEffect } from "react";

const DarkCtx = createContext<{ dark: boolean; toggle: () => void }>({
  dark: false, toggle: () => {},
});

export function useDark() { return useContext(DarkCtx); }

export default function DarkProvider({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <DarkCtx.Provider value={{ dark, toggle: () => setDark((d) => !d) }}>
      {children}
    </DarkCtx.Provider>
  );
}
