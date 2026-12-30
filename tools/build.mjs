import {build} from 'esbuild';
import {createHash} from 'node:crypto';
import {writeFileSync,mkdirSync,copyFileSync,readFileSync} from 'node:fs';
mkdirSync('docs',{recursive:true});
await build({
    entryPoints:['src/main.js'],bundle:true,format:'iife',target:'es2020',
    legalComments:'eof',minify:true,charset:'utf8',outfile:'docs/app.js',
    define:{__DIAGNOSTICS__:process.argv.includes('--dev')?'true':'false'}
});
for(const name of ['style.css','seal.svg'])copyFileSync('src/'+name,'docs/'+name);
const stamp=file=>createHash('sha256').update(readFileSync('docs/'+file)).digest('hex').slice(0,12);
const html=readFileSync('src/index.html','utf8').replace(/\.\/(app\.js|style\.css)"/g,
    (_,name)=>'./'+name+'?v='+stamp(name)+'"');
writeFileSync('docs/index.html',html);
writeFileSync('docs/.nojekyll','');
const credits=['Three.js','meshoptimizer'].map((name,i)=>{
    const dir='node_modules/'+['three','meshoptimizer'][i];
    return name+'\n\n'+readFileSync(dir+(i?'/LICENSE.md':'/LICENSE'),'utf8');
});
writeFileSync('docs/open-source.txt',credits.join('\n\n'));
