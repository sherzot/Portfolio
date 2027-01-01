import { skillGroups } from "@/lib/data";
import { strings,type Lang } from "@/lib/i18n";
export function Skills({lang}:{lang:Lang}) {const t=strings(lang);return <section className="shell section" id="skills"><div className="section-heading"><h2>{t.skillsTitle}</h2></div><div className="skills-grid">{skillGroups.map(g=><article key={g.level} className="skill-card"><h3>{t[g.level]}</h3><ul className="tags">{g.items.map(s=><li key={s}>{s}</li>)}</ul></article>)}</div></section>}
