"use client";
import { createContext, useContext, type ReactNode } from "react";
import { strings, type Lang } from "@/lib/i18n";
const LanguageContext = createContext<Lang>("ja");
// Locale follows the URL; no client-side override of indexed content.
export function LanguageProvider({children,lang="ja"}:{children:ReactNode;lang?:Lang}) {
  return <LanguageContext.Provider value={lang}>{children}</LanguageContext.Provider>;
}
export function useLang() { const lang=useContext(LanguageContext);return {lang,t:strings(lang)}; }
