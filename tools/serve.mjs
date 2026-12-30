import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root=resolve('docs');
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript',
    '.svg':'image/svg+xml','.webp':'image/webp','.txt':'text/plain; charset=utf-8','.jpg':'image/jpeg'};
const port=Number(process.env.PORT||4173);
createServer(async(req,res)=>{
    try{
        const path=decodeURIComponent(new URL(req.url,'http://localhost/').pathname);
        const file=resolve(root,'.'+path+(path.endsWith('/')?'index.html':''));
        if(!file.startsWith(root+sep)||!types[extname(file)])throw Error();
        const body=await readFile(file);
        res.writeHead(200,{'Content-Type':types[extname(file)],'Content-Length':body.length,'Cache-Control':'no-store'});
        res.end(body);
    }catch{res.writeHead(404);res.end('Not found');}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port+'/'));
