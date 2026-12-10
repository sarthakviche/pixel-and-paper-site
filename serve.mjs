// Local preview of the new site: node serve.mjs, then open http://localhost:8138
import http from 'http';import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'public');
const types={'.html':'text/html; charset=utf-8','.mp4':'video/mp4','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'};
http.createServer((q,r)=>{const u=decodeURIComponent(new URL(q.url,'http://x').pathname);
  const f=path.join(root,u==='/'?'index.html':u);
  if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end()}
  const size=fs.statSync(f).size,h={'Content-Type':types[path.extname(f)]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'no-store'};
  const m=/bytes=(\d+)-(\d*)/.exec(q.headers.range||'');
  if(m){const a=+m[1],b=Math.min(m[2]?+m[2]:size-1,size-1);r.writeHead(206,{...h,'Content-Range':`bytes ${a}-${b}/${size}`,'Content-Length':b-a+1});return fs.createReadStream(f,{start:a,end:b}).pipe(r)}
  r.writeHead(200,{...h,'Content-Length':size});fs.createReadStream(f).pipe(r)}).listen(8138,'127.0.0.1');
