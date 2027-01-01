import type { MetadataRoute } from "next";
import { identity,locales,projects } from "@/content/projects";
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap{return locales.flatMap(lang=>["",...projects.map(p=>"projects/"+p.slug+"/")].map(suffix=>({url:identity.site+"/"+lang+"/"+suffix,alternates:{languages:Object.fromEntries(locales.map(x=>[x,identity.site+"/"+x+"/"+suffix]))}})))}
