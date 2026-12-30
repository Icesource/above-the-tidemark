import {build} from 'esbuild';
import {writeFileSync,mkdirSync,copyFileSync,readFileSync} from 'node:fs';
mkdirSync('docs',{recursive:true});
await build({
    entryPoints:['src/main.js'],bundle:true,format:'iife',target:'es2020',
    legalComments:'eof',minify:true,charset:'utf8',outfile:'docs/app.js',
    define:{__DIAGNOSTICS__:process.argv.includes('--dev')?'true':'false'}
});
for(const name of ['index.html','style.css','seal.svg']){
    try {copyFileSync('src/'+name,'docs/'+name);}
    catch(e){if(e.code!=='ENOENT'||name==='index.html')throw e;}
}
writeFileSync('docs/.nojekyll','');
const credits=['Three.js','meshoptimizer'].map((name,i)=>{
    const dir='node_modules/'+['three','meshoptimizer'][i];
    return name+'\n\n'+readFileSync(dir+(i?'/LICENSE.md':'/LICENSE'),'utf8');
});
writeFileSync('docs/open-source.txt',credits.join('\n\n'));
