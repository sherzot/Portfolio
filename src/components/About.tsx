import { strings,type Lang } from "@/lib/i18n";
export function About({lang}:{lang:Lang}) {const t=strings(lang);return <section className="shell section" id="about"><div className="section-heading"><h2>{t.about}</h2></div><p className="about-copy">{t.aboutText}</p></section>}
