// Static export: all routes use real document navigation and server-rendered markup.
// Next runtime / Flight payloads are unnecessary on this fully static site.
// Remove only recognized framework-generated scripts; retain JSON-LD and theme init.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
const locales = ["ja", "en", "uz"];
let pages = 0;
async function visit(dir, locale) {
  for (const entry of await readdir(dir, {withFileTypes:true})) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      await visit(path, dir === "out" && locales.includes(entry.name) ? entry.name : locale);
    } else if (entry.name.endsWith(".html")) {
      let html = await readFile(path, "utf8");
      if (!/<html\b[^>]*\blang="ja"/.test(html)) throw new Error("Unexpected HTML language: "+path);
      html = html.replace(/(<html\b[^>]*\blang=")ja(")/, "$1"+locale+"$2");
      html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/g, (tag, attrs, body) => {
        if (/\bsrc="\/_next\/static\/[^"]+"/.test(attrs) || /^\s*(?:\(self\.__next_f=self\.__next_f\|\|\[\]\)\.push|self\.__next_f\.push)\(/.test(body)) return "";
        return tag;
      });
      html = html.replace(/<link\b[^>]*>/g, tag => /\bas="script"/.test(tag) && /\bhref="\/_next\/static\//.test(tag) ? "" : tag);
      if (/self\.__next_f|<script\b[^>]*src="\/_next\//.test(html)) throw new Error("Unrecognized runtime payload: "+path);
      if (!html.includes("</body>")) throw new Error("Unexpected page: "+path);
      html = html.replace("</body>", '<script src="/portfolio-interactions.js" defer></script></body>');
      await writeFile(path, html);
      pages++;
    }
  }
}
await visit("out", "ja");
if (pages < 22) throw new Error("Incomplete export: "+pages);
console.log("Static HTML enhanced without framework hydration: "+pages+" pages");
