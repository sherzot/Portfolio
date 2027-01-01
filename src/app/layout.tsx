import type { Metadata,Viewport } from "next";
import "./globals.css";
import { identity } from "@/content/projects";
export const metadata:Metadata={metadataBase:new URL(identity.site),authors:[{name:identity.name}],creator:identity.name,icons:{icon:"/sher-favicon.svg"},robots:{index:true,follow:true}};
export const viewport:Viewport={colorScheme:"light dark",themeColor:[{media:"(prefers-color-scheme: light)",color:"#f6f7f9"},{media:"(prefers-color-scheme: dark)",color:"#0c111b"}]};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="ja" className="dark" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"(function(){try{var s=localStorage.getItem('portfolio-theme');var d=s==='light'?false:s==='dark'?true:window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}})()"}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Person",name:identity.name,jobTitle:"Full-Stack Engineer",url:identity.site,email:identity.email,sameAs:[identity.github]})}}/></head><body>{children}</body></html>;
}
