import { readFile, writeFile, mkdir, lstat, rm } from 'node:fs/promises';
import { resolve, dirname, sep } from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const source=resolve(process.argv[2]), target=resolve(process.argv[3]);
assert(source!==target && !source.startsWith(target+sep) && !target.startsWith(source+sep),'Separate directories required');
const manifestName='.svl-mirror-manifest.json';
const safe=(root,name)=>{
 assert(/^(?:[A-Za-z0-9_-][A-Za-z0-9_.-]*\/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*$/.test(name),'Unsafe managed path: '+name);
 const dest=resolve(root,name);assert(dest.startsWith(root+sep));return dest;
};
const digest=b=>createHash('sha256').update(b).digest('hex');
async function exists(path){try{return await lstat(path)}catch(e){if(e.code==='ENOENT')return null;throw e;}}
async function safeParents(path){
 for(let p=path;p!==target;p=dirname(p)){
  const s=await exists(p);assert(!s?.isSymbolicLink(),'Symlink refused: '+p);
 }
}
async function load(root,optional=false){
 const path=resolve(root,manifestName);
 const s=await exists(path);
 if(!s&&optional)return {schema:1,files:{}};
 assert(s?.isFile()&&!s.isSymbolicLink(),'Invalid manifest');
 const m=JSON.parse(await readFile(path,'utf8'));
 assert(m.schema===1&&m.files&&typeof m.files==='object'&&!Array.isArray(m.files),'Invalid manifest format');
 for(const [name,hash] of Object.entries(m.files)){safe(root,name);assert(/^[a-f0-9]{64}$/.test(hash),'Invalid hash');}
 return m;
}
const next=await load(source), prev=await load(target,true);
assert(Object.keys(next.files).length>0,'Empty mirror refused');
const contents=new Map();
// Validate the complete source and existing managed state before changing any file.
for(const [name,hash] of Object.entries(next.files)){
 const data=await readFile(safe(source,name));
 assert.equal(digest(data),hash,'Corrupt artifact: '+name);
 contents.set(name,data);
 await safeParents(safe(target,name));
 const existing=await exists(safe(target,name));
 assert(!existing||existing.isFile(),'Non-file collision: '+name);
}
for(const [name,hash] of Object.entries(prev.files)){
 const path=safe(target,name);
 await safeParents(path);
 const existing=await exists(path);
 assert(existing?.isFile()&&digest(await readFile(path))===hash,'Managed file changed outside sync: '+name);
}
let removed=0, written=0;
for(const [name,data] of contents){
 const path=safe(target,name);
 const existing=await exists(path);
 if(!existing||digest(await readFile(path))!==next.files[name]){await mkdir(dirname(path),{recursive:true});await writeFile(path,data);written++;}
}
for(const name of Object.keys(prev.files))if(!Object.hasOwn(next.files,name)){await rm(safe(target,name));removed++;}
await writeFile(resolve(target,manifestName),JSON.stringify(next,null,2)+'\n');
console.log(JSON.stringify({managed:contents.size,written,removed,unmanaged:'preserved'}));
