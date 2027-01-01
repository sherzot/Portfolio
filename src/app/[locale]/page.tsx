import { notFound } from "next/navigation";
import { locales,type Lang } from "@/content/projects";
import { Portfolio } from "@/components/Portfolio";
import { localizedMetadata } from "@/lib/metadata";
type Props={params:Promise<{locale:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return locales.map(locale=>({locale}))}
async function getLocale(params:Props["params"]):Promise<Lang>{const {locale}=await params;if(!locales.includes(locale as Lang))notFound();return locale as Lang}
export async function generateMetadata({params}:Props){return localizedMetadata(await getLocale(params))}
export default async function Page({params}:Props){return <Portfolio lang={await getLocale(params)}/>}
