import { identity,type Lang } from "@/content/projects";
import { strings } from "@/lib/i18n";
export function Footer({lang}:{lang:Lang}) {return <footer className="shell footer"><span>© {identity.name}</span><a href={identity.github}>GitHub ↗</a><a href={"/"+lang+"/#contact"}>{strings(lang).contact}</a></footer>}
