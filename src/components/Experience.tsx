import { experienceData } from "@/lib/data";
import { strings, type Lang } from "@/lib/i18n";

export function Experience({ lang }: { lang: Lang }) {
  const t = strings(lang);

  return (
    <section className="shell section" id="experience">
      <div className="section-heading">
        <h2>{t.selectedExperience}</h2>
        <p>{t.selectedExperienceIntro}</p>
      </div>
      <ol className="timeline" role="list">
        {experienceData.map((e) => (
          <li className="timeline-row" data-current={e.current} key={e.period.en}>
            <span className="timeline-marker" aria-hidden="true" />
            <p className="period">{e.period[lang]}</p>
            <div className="timeline-detail">
              <div className="timeline-title">
                <h3>{typeof e.company === "string" ? e.company : e.company[lang]}</h3>
                {e.current && <span className="timeline-status">{t.current}</span>}
              </div>
              <p className="role">{e.role[lang]}</p>
              <p>{e.description[lang]}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
