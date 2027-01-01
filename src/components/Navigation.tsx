import { locales, identity, type Lang } from "@/content/projects";
import { strings } from "@/lib/i18n";
import { BrandMark } from "./BrandMark";
import { Sun, Moon } from "lucide-react";
export function Navigation({lang,slug}:{lang:Lang;slug?:string}) {
 const t=strings(lang);
 const home="/"+lang+"/";
 return <header className="site-header"><nav className="shell nav" aria-label={t.language === "言語" ? "主要ナビゲーション" : lang==="uz"?"Asosiy navigatsiya":"Primary navigation"}>
   <a className="brand" href={home}><BrandMark className="brand-mark"/><span>Sher<span className="brand-dot">.</span></span></a>
   <div className="nav-links">{(["work","experience","skills","about","contact"] as const).map(k=><a key={k} href={home+"#"+(k==="work"?"projects":k)}>{t[k]}</a>)}</div>
   <div className="nav-actions"><div className="language" aria-label={t.language}>{locales.map(x=><a key={x} href={"/"+x+"/"+(slug?"projects/"+slug+"/":"")} lang={x} hrefLang={x} aria-current={x===lang?"true":undefined}>{x.toUpperCase()}</a>)}</div><button type="button" className="theme-button" data-theme-toggle aria-label={t.theme} hidden><Sun className="theme-sun" size={19} aria-hidden="true"/><Moon className="theme-moon" size={19} aria-hidden="true"/></button><a className="github-nav" href={identity.github} aria-label="GitHub"><span>GitHub</span> ↗</a></div>
 </nav></header>;
}
