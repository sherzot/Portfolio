import { Navigation } from "./Navigation";
import { Hero } from "./Hero";
import { Projects } from "./Projects";
import { Experience } from "./Experience";
import { Skills } from "./Skills";
import { About } from "./About";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { strings,type Lang } from "@/lib/i18n";
export function Portfolio({lang}:{lang:Lang}) {const t=strings(lang);return <><a className="skip-link" href="#main">{t.skip}</a><Navigation lang={lang}/><main id="main" tabIndex={-1}><Hero lang={lang}/><Projects lang={lang}/><Experience lang={lang}/><Skills lang={lang}/><About lang={lang}/><Contact lang={lang}/></main><Footer lang={lang}/></>}
