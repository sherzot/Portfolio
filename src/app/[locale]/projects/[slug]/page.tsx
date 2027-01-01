import { notFound } from "next/navigation";
import { locales,projects,type Lang } from "@/content/projects";
import { CaseStudy } from "@/components/CaseStudy";
import { localizedMetadata } from "@/lib/metadata";
type Props={params:Promise<{locale:string;slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return locales.flatMap(locale=>projects.map(p=>({locale,slug:p.slug})))}
async function resolve(params:Props["params"]){const {locale,slug}=await params;const project=projects.find(p=>p.slug===slug);if(!project||!locales.includes(locale as Lang))notFound();return {lang:locale as Lang,project}}
export async function generateMetadata({params}:Props){const {lang,project}=await resolve(params);return localizedMetadata(lang,project)}
export default async function Page({params}:Props){const {lang,project}=await resolve(params);return <CaseStudy lang={lang} project={project}/>}
