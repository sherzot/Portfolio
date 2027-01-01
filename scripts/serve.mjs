import {createServer} from "node:http";
import {readFile,stat} from "node:fs/promises";
import {resolve,extname,sep} from "node:path";
const root=resolve("out"),port=Number(process.env.PORT||4173);
const mime={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".svg":"image/svg+xml",".png":"image/png",".xml":"application/xml",".txt":"text/plain; charset=utf-8",".json":"application/json"};
createServer(async(req,res)=>{try{if(req.method!=="GET"&&req.method!=="HEAD"){res.writeHead(405);res.end();return}const path=decodeURIComponent(new URL(req.url,"http://localhost").pathname);let file=resolve(root,"."+path);if(file!==root&&!file.startsWith(root+sep))throw new Error("Invalid path");if((await stat(file)).isDirectory())file=resolve(file,"index.html");const body=await readFile(file);res.writeHead(200,{"Content-Type":mime[extname(file)]||"application/octet-stream"});res.end(req.method==="HEAD"?undefined:body)}catch{res.writeHead(404);res.end("Not found")}}).listen(port,"127.0.0.1",()=>console.log("Static review server at http://127.0.0.1:"+port));
