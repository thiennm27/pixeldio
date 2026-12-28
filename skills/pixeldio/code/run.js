#!/usr/bin/env node
// Runs a drawing script with the whole kit already loaded, so the kit never has to be copied.
//   node run.js my-picture.js [png|sheet|mp4|gif] [style=cozy] [level=medium] [size=1080p,4k] [lang=vi,en] [out=.] [words=words] chosen=user|me
//   node run.js bundle [style=neon] > kit.js      the kit as one file, for a web page
const fs=require('fs'),path=require('path'),{createRequire}=require('module'),here=__dirname,root=path.join(here,'..');
const ARG={mode:''};let script;for(const a of process.argv.slice(2)){const m=a.match(/^(\w+)=(.*)$/);if(m)ARG[m[1]]=m[2];else if(!script)script=a;else ARG.mode=a}
if(!script){console.log(fs.readFileSync(__filename,'utf8').split('\n').slice(1,5).join('\n'));process.exit(1)}
const js=f=>[...fs.readFileSync(path.join(root,f),'utf8').matchAll(/```js\n([\s\S]*?)```/g)].map(m=>m[1]),file=f=>fs.readFileSync(path.join(here,f),'utf8');
const st=ARG.style||'cozy',sty=path.join(root,'styles',st+'.md');if(!fs.existsSync(sty)){console.error('No style '+st);process.exit(1)}
const kit=[...js('SKILL.md').slice(0,2),st==='cozy'?'':js('styles/'+st+'.md')[0],js('motion.md')[0],file('text.js')].join('\n');
if(script==='bundle'){process.stdout.write(kit);process.exit()}
// Nothing is drawn before kind, size, level and language are settled: section 0 of SKILL.md
if(!['user','me'].includes(ARG.chosen)||!ARG.level){console.error('STOP: nothing was drawn. Has the user chosen the kind (still picture, GIF or short video), the size, the detail level and the language? If not, ask now, in one message, and wait for the answer (section 0 of SKILL.md). Then run again with level=... size=... chosen=user. Use chosen=me only if the user left it to you or nobody can answer.');process.exit(1)}
script=path.resolve(script);const dir=path.dirname(script),out=path.resolve(ARG.out||'.');fs.mkdirSync(out,{recursive:true});
// One table of words per language: words/<language>.json beside the script. The first language is the reference
const wd=path.resolve(dir,ARG.words||'words'),all=fs.existsSync(wd)?fs.readdirSync(wd).filter(f=>f.endsWith('.json')).map(f=>f.slice(0,-5)).sort():[],langs=ARG.lang?ARG.lang.split(','):all.length?all:[''],WORDS={};
for(const l of new Set([...langs,...all]))if(l){const f=path.join(wd,l+'.json');if(!fs.existsSync(f)){console.error('No table '+f);process.exit(1)}WORDS[l]=JSON.parse(fs.readFileSync(f,'utf8'))}
const notes=[],keys=new Set(Object.values(WORDS).flatMap(Object.keys));for(const l of langs)if(l)for(const k of keys)if(!(k in WORDS[l]))notes.push(`${l}.json has no "${k}"`);
// Letters beyond Latin, looked up only when a word needs one: letters/*.txt drawn by hand (see letters/README.md), then the Chinese set
let drawn,zh;const MORE=ch=>{const dir=path.join(here,'letters');if(!drawn){drawn=new Map();for(const f of fs.existsSync(dir)?fs.readdirSync(dir):[])if(f.endsWith('.txt')&&!f.includes('LICENSE'))for(const l of fs.readFileSync(path.join(dir,f),'utf8').split(/\r?\n/)){const m=l.match(/^(\S) ([#./]+)((?: thin| up\d)*)\s*$/u);if(m)drawn.set(m[1],{rows:m[2].split('/'),top:-(m[3].match(/up(\d)/)?.[1]||0),thin:m[3].includes('thin')})}}
  if(drawn.has(ch))return drawn.get(ch);const c=ch.codePointAt(0);if(c<0x3000||c>0xffff)return;if(!zh){const parts=fs.existsSync(dir)?fs.readdirSync(dir).filter(f=>/^zh-\d\.b64$/.test(f)).sort():[];zh=new Map();if(parts.length){const b=require('zlib').inflateSync(Buffer.from(parts.map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join(''),'base64'));for(let i=0;i<b.length;i+=21)zh.set(b.readUInt16BE(i),b.subarray(i+2,i+21))}}
  const g=zh.get(c);if(!g)return;const rows=[];for(let i=1;i<19;i+=3){const v=g[i]<<16|g[i+1]<<8|g[i+2];for(const r of[v>>12,v&4095])rows.push(r.toString(2).padStart(12,'0').replace(/0/g,'.').replace(/1/g,'#'))}return{rows,top:-2,thin:true,w:g[0]-1}};
const tail=`
const LEVEL=ARG.level||'medium';if(!['coarse','medium','fine'].includes(LEVEL))throw Error('level is coarse, medium or fine');detail(LEVEL);const JOBS=[];
// make(name, thing): thing = film({...}), or w=>picture (a Grid or a clip); w = the words of one language
const make=(name,thing)=>JOBS.push([name,thing]);
return(async()=>{await(async()=>{
/*SCRIPT*/
})();
const fs=require('fs'),path=require('path'),said=(f,x)=>console.log(path.relative(process.cwd(),f)+'  '+x),fit=(g,max)=>{const k=Math.max(1,Math.floor(max/Math.max(g.cw,g.ch)));return g.cw*k};
for(const[name,thing]of JOBS)for(const l of langs){const w=WORDS[l]||{},base=path.join(out,name+(l?'-'+l:'')),sizes=(ARG.size||'1080p').split(',');
  if(thing.film){const mode=ARG.mode||'sheet';
    if(mode==='sheet'){const g=filmSheet(thing,w,l);save(g,base+'-frames.png',g.cw);said(base+'-frames.png',thing.scenes.length+' scenes, '+thing.dur+' s')}
    else if(mode==='gif'){const c=filmClip(thing,w,l),W=ARG.size?px(c.frames[0],sizes[0]):fit(c.frames[0],960);saveGif(c,base+'.gif',W);said(base+'.gif',W+' px wide, no sound')}
    else if(mode==='png'){const g=thing.frame(+(ARG.at||thing.dur-.1),w,l);for(const s of sizes)save(g,base+'-'+s+'.png',px(g,s))}
    else{if(!hasFfmpeg()){console.log('ffmpeg is not on this machine, so no MP4 can be made here. Nothing was installed. Offer the GIF instead: same command with gif in place of mp4.');process.exitCode=2;return}
      const g=thing.frame(0,w,l),outs=sizes.map(s=>({width:px(g,s),file:base+'-'+s+'.mp4'})),wav=path.join(out,name+'.wav');soundtrack(thing,wav);await mp4(thing,w,l,wav,outs);fs.unlinkSync(wav);for(const o of outs)said(o.file,o.width+' x '+o.width/g.cw*g.ch+', '+thing.dur+' s, '+(fs.statSync(o.file).size/1e6).toFixed(1)+' MB')}
    continue}
  const g=thing(w,l);if(g.frames){if(ARG.mode==='sheet'){const s=sheet({all:g});save(s.grid,base+'-frames.png',s.grid.cw)}else{const W=ARG.size?px(g.frames[0],sizes[0]):fit(g.frames[0],960);saveGif(g,base+'.gif',W);said(base+'.gif',W+' px wide '+JSON.stringify(check(g)))}}
  else for(const s of sizes){const W=px(g,s);save(g,base+'-'+s+'.png',W);said(base+'-'+s+'.png',W+' x '+W/g.cw*g.ch+', empty cells '+g.holes())}}
for(const n of[...notes,...textReport()])console.log('CHECK: '+n)})()`;
new Function('require','ARG','WORDS','langs','out','notes','__dirname','MORE',kit+'\n'+file('film.js')+'\n'+tail.replace('/*SCRIPT*/',()=>fs.readFileSync(script,'utf8')))(createRequire(script),ARG,WORDS,langs,out,notes,dir,MORE).catch(e=>{console.error(e);process.exit(1)});
