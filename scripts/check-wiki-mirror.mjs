import {mkdtemp,readFile,writeFile,mkdir,rm,cp} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
const dir=await mkdtemp(join(tmpdir(),'svl-mirror-test-'));
const run=(script,args,ok=true)=>{
 const r=spawnSync(process.execPath,[script,...args],{encoding:'utf8'});
 assert.equal(r.status===0,ok,r.stdout+r.stderr);
 return r.stdout;
};
try{
 const out=join(dir,'out'),target=join(dir,'target');
 console.log(run('scripts/prepare-wiki-mirror.mjs',['.',out]));
 const m=JSON.parse(await readFile(join(out,'.svl-mirror-manifest.json'),'utf8'));
 for(const page of ['Save-Management','Save-Sync']){
  const key='tutorials-'+page;
  assert(m.files[key+'.md']);
  for(const index of ['Home.md','_Sidebar.md','SUMMARY.md','android-Overview.md'])
   assert((await readFile(join(out,index),'utf8')).includes(']('+key+')'),index+' -> '+key);
 }
 assert(m.files['Home.md']&&m.files['android-Overview.md']&&m.files['docs/tutorials/image/avalonia/main.png']);
 assert((await readFile(join(out,'features-Instance-Management.md'),'utf8')).includes('](docs/tutorials/image/avalonia/main.png)'));
 assert((await readFile(join(out,'tutorials-Getting-Started.md'),'utf8')).includes('](features-Settings)'));
 assert((await readFile(join(out,'archive-Getting-Started-Old.md'),'utf8')).includes('](docs/tutorials/image/Getting-Started/main.png)'));
 await mkdir(target);await writeFile(join(target,'Manual.md'),'keep me');
 run('scripts/apply-wiki-mirror.mjs',[out,target]);
 assert.equal(await readFile(join(target,'Manual.md'),'utf8'),'keep me');
 assert(JSON.parse(run('scripts/apply-wiki-mirror.mjs',[out,target])).written===0);
 await writeFile(join(target,'Home.md'),'manual change');
 run('scripts/apply-wiki-mirror.mjs',[out,target],false);
 assert.equal(await readFile(join(target,'Home.md'),'utf8'),'manual change');
 await cp(join(out,'Home.md'),join(target,'Home.md'));
 const healthy=await readFile(join(target,'Home.md'),'utf8');
 await writeFile(join(out,'Home.md'),'corrupt artifact');
 run('scripts/apply-wiki-mirror.mjs',[out,target],false);
 assert.equal(await readFile(join(target,'Home.md'),'utf8'),healthy);
 console.log('Wiki mirror checks passed');
}finally{await rm(dir,{recursive:true,force:true});}
