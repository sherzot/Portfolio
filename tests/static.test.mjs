import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,readdirSync,existsSync} from "node:fs";
import {join} from "node:path";
const locales=["ja","en","uz"],slugs=["enterprise-engineering-framework","nexora","ai-business-concierge","shigoto-navi","jobmatcher","github-profile-engine"];
function html(path){return readFileSync(join("out",path,"index.html"),"utf8")}
function scan(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?scan(join(dir,e.name)):e.name.endsWith(".html")?[join(dir,e.name)]:[])}
test("static root and localized home include exact ordered featured registry",()=>{for(const path of ["",...locales]){const text=html(path);assert.match(text,new RegExp('<html[^>]*lang="'+(path||"ja")+'"'));assert.deepEqual([...text.matchAll(/data-project="([^"]+)"/g)].map(m=>m[1]),slugs);assert.equal([...text.matchAll(/data-category="flagship"/g)].length,3);assert.match(text,/sherzoddeveloper@gmail\.com/);assert.match(text,/data-netlify="true"/);assert.match(text,/netlify-honeypot="bot-field"/);assert.match(text,/href="#main"/);assert.match(text,/id="projects"/);assert.match(text,/id="hero"/);}});
test("case studies and route-specific metadata",()=>{for(const lang of locales){for(const slug of ["",...slugs]){const suffix=slug?"projects/"+slug+"/":"";const text=html(lang+"/"+suffix);assert.match(text,new RegExp('<html[^>]*lang="'+lang+'"'));assert.ok(text.includes('rel="canonical" href="https://sherdev.netlify.app/'+lang+'/'+suffix+'"'));for(const x of locales)assert.ok(text.includes('hrefLang="'+x+'"')||text.includes('hreflang="'+x+'"'));assert.ok(text.includes('https://sherdev.netlify.app/'+lang+'/'+suffix));}}});
test("no obsolete links, unverified metrics or private resume in published pages",()=>{for(const f of scan("out")){const text=readFileSync(f,"utf8");assert.doesNotMatch(text,/drive\.google\.com|renue|\+300%|99\.9%|99,9%/i,f);}});
test("sitemap includes all 21 canonical localized URLs",()=>{const xml=readFileSync("out/sitemap.xml","utf8");for(const lang of locales){assert.ok(xml.includes("<loc>https://sherdev.netlify.app/"+lang+"/</loc>"));for(const slug of slugs)assert.ok(xml.includes("<loc>https://sherdev.netlify.app/"+lang+"/projects/"+slug+"/</loc>"));}assert.equal((xml.match(/<loc>/g)||[]).length,21);});
test("internal assets exist",()=>{for(const f of scan("out")){const text=readFileSync(f,"utf8");for(const m of text.matchAll(/(?:href|src)="(\/[^"#?]+)"/g)){const url=decodeURIComponent(m[1]);if(url.startsWith("//"))continue;assert.ok(existsSync("out"+url)||existsSync("out"+url+"/index.html"),url+" in "+f)}}});
test("published HTML is hydration-free with progressive enhancement and intact metadata",()=>{
  for(const f of scan("out")){
    const text=readFileSync(f,"utf8");
    assert.doesNotMatch(text,/self\.__next_f|<script\b[^>]*src="\/_next\//,f);
    assert.equal((text.match(/src="\/portfolio-interactions\.js"/g)||[]).length,1,f);
    assert.match(text,/application\/ld\+json/,f);
  }
  assert.ok(readFileSync("out/portfolio-interactions.js").length<=3000);
});

test("career timeline exposes three roles and exactly one localized current status", () => {
  const labels = { ja: "現職", en: "Current role", uz: "Hozirgi ish" };
  for (const path of ["", ...locales]) {
    const text = html(path);
    const timeline = text.match(/<ol class="timeline"[^>]*>([\s\S]*?)<\/ol>/)?.[1];
    assert.ok(timeline, path);
    assert.equal((timeline.match(/class="timeline-row"/g) || []).length, 3);
    assert.equal((timeline.match(/data-current="true"/g) || []).length, 1);
    assert.equal((timeline.match(/data-current="false"/g) || []).length, 2);
    assert.equal((timeline.match(/class="timeline-marker" aria-hidden="true"/g) || []).length, 3);
    assert.ok(timeline.includes('class="timeline-status">' + labels[path || "ja"] + '</span>'));
    assert.match(timeline, /data-current="true"[\s\S]*Trabox Co\., Ltd\./);
  }
});
