// Build one self-contained HTML file. The distributed gallery and all
// lower-detail streaming packages remain outside this offline edition.
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {editions} from '../src/editions.js';

const read=file=>readFileSync('docs/'+file,'utf8');
const style='<style>\n'+read('style.css')+'\n</style>';
const seal='data:image/svg+xml;base64,'+Buffer.from(read('seal.svg')).toString('base64');
const inline=s=>'<script>\n'+s.replace(/<\/script/gi,'<\\/script')+'\n</script>';
const files=[...editions.base.filter(([id])=>id==='valley'),...editions.detail];
const elements=files.map(([name,size])=>{
    const source=read('assets/'+name+'.js');
    if(source.length!==size)throw Error('Incorrect resource size for '+name);
    return inline(source);
});
const scripts=[
    '<script type="text/plain" id="credits">\n'+read('open-source.txt')+'\n</script>',
    inline('globalThis.TIDEMARK_EMBEDDED=true;'),...elements,inline(read('app.js'))
].join('\n');

const page=read('index.html')
    .replace(/<link rel="stylesheet" [^>]+>/,()=>style)
    .replaceAll('./seal.svg',seal)
    .replace(/<script defer src="\.\/app\.js[^"]*"><\/script>/,'')
    .replace('</body>',()=>scripts+'\n</body>');
if(/(?:src|href)="\.\/|globalThis\.valley=/.test(page))throw Error('Unexpected resource or diagnostics in standalone');
mkdirSync('proofs/release',{recursive:true});
writeFileSync('proofs/release/index.html',page);
console.log('proofs/release/index.html',Buffer.byteLength(page),'bytes');
