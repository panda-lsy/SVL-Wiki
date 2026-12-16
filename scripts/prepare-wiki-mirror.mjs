import { readdir, readFile, writeFile, mkdir, stat, copyFile } from 'node:fs/promises';
import { resolve, relative, dirname, posix, sep } from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

const root=resolve(process.argv[2]||'.'), out=resolve(process.argv[3]||'wiki-output');
assert(out!==root && !root.startsWith(out+sep),'Output must not contain the source');
await mkdir(out,{recursive:true});
assert.equal((await readdir(out)).length,0,'Use a fresh output directory');
const walk=async(dir)=>{
 const files=[];
 for(const entry of await readdir(resolve(root,dir),{withFileTypes:true})){
  const name=posix.join(dir,entry.name);
  assert(!entry.isSymbolicLink(),'Unexpected symlink: '+name);
  if(entry.isDirectory())files.push(...await walk(name));
  else if(entry.isFile())files.push(name);
 }
 return files;
};
const sources=['README.md','SUMMARY.md','_Sidebar.md',...await walk('docs'),...await walk('images')].sort();
const isDoc=s=>s.endsWith('.md');
const docs=new Map(sources.filter(isDoc).map(s=>[s,s==='README.md'?'Home.md':s.startsWith('docs/')?s.slice(5).replaceAll('/','-'):s]));
const assets=new Set(sources.filter(s=>!isDoc(s)));
const names=[...docs.values(),...assets].map(s=>s.toLowerCase());
assert.equal(new Set(names).size,names.length,'Mirror destination collision');
let links=0, images=0;
const legacy={
 'docs/archive/image/Getting-Started/':'docs/tutorials/image/Getting-Started/',
 'docs/archive/Creating-Instance':'docs/tutorials/Creating-Instance',
 'docs/archive/Installing-Mods':'docs/tutorials/Installing-Mods'
};
function rewrite(src,target,asset=false){
 if(!target||/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(target))return target;
 const match=target.match(/^([^?#]*)([?#].*)?$/);
 if(!match)return target;
 const suffix=match[2]||'';
 let path=match[1].startsWith('/')?posix.normalize(match[1].slice(1)):posix.normalize(posix.join(posix.dirname(src),match[1]));
 for(const [from,to] of Object.entries(legacy))if(path===from||(from.endsWith('/')&&path.startsWith(from)))path=to+path.slice(from.length);
 assert(!path.startsWith('../')&&path!=='..','Link escapes source: '+src+' '+target);
 if(assets.has(path)){images++;return path+suffix;}
 const doc=docs.get(path)||docs.get(path+'.md')||docs.get(posix.join(path,'README.md'));
 if(!asset&&doc){links++;return doc.slice(0,-3)+suffix;}
 throw Error('Unresolved local '+(asset?'asset':'link')+': '+src+' -> '+target);
}
const manifest={schema:1,files:{}};
async function save(path,data){
 const dest=resolve(out,path);
 assert(dest.startsWith(out+sep),'Invalid output path');
 await mkdir(dirname(dest),{recursive:true});
 await writeFile(dest,data);
 manifest.files[path]=createHash('sha256').update(data).digest('hex');
}
for(const [src,dest] of docs){
 let fence=null;
 const text=(await readFile(resolve(root,src),'utf8')).split(/\r?\n/).map(line=>{
  const mark=line.match(/^\s{0,3}(`{3,}|~{3,})/);
  if(mark){if(!fence)fence=mark[1][0];else if(mark[1][0]===fence)fence=null;return line;}
  if(fence)return line;
  return line.replace(/(!?\[[^\]]*\]\()([^\s)]+)(\))/g,(_,start,target,end)=>start+rewrite(src,target,start.startsWith('!'))+end)
   .replace(/(<img\b[^>]*?\bsrc=["'])([^"']+)(["'])/gi,(_,start,target,end)=>start+rewrite(src,target,true)+end)
   .replace(/(<a\b[^>]*?\bhref=["'])([^"']+)(["'])/gi,(_,start,target,end)=>start+rewrite(src,target)+end);
 }).join('\n');
 await save(dest,text);
}
for(const src of assets)await save(src,await readFile(resolve(root,src)));
await writeFile(resolve(out,'.svl-mirror-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({pages:docs.size,assets:assets.size,rewrittenPageLinks:links,rewrittenAssetLinks:images,files:Object.keys(manifest.files).length}));
