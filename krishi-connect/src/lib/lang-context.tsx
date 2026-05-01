"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import type { Language } from "@/lib/i18n";

interface LangContextType {
  lang: Language;
  setLang: (l: Language) => void;
}
const LangContext = createContext<LangContextType>({ lang: "en", setLang: () => {} });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");
  useEffect(() => {
    const stored = localStorage.getItem("krishi_lang") as Language;
    if (stored) setLangState(stored);
  }, []);
  const setLang = (l: Language) => {
    setLangState(l);
    localStorage.setItem("krishi_lang", l);
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() { return useContext(LangContext); }
