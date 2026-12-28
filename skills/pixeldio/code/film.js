// Films: scenes, cuts, camera, captions, music, sound effects, MP4. Runs after the drawing kit, motion.md and text.js (see run.js).
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),seg=(t,a,b)=>clamp((t-a)/(b-a)),lerp=(a,b,p)=>a+(b-a)*p;   // seg: how far t is between a and b, 0 to 1
const ease={io:p=>p*p*(3-2*p),out:p=>1-(1-p)**3,in:p=>p*p,back:p=>1+2.2*(p-1)**3+1.2*(p-1)**2};
// Position on a path of [time,x,y] stops
const along=(t,P)=>{const i=P.findIndex(p=>t<p[0]);if(i===0)return P[0].slice(1);if(i<0)return P.at(-1).slice(1);const a=P[i-1],b=P[i],p=ease.io(seg(t,a[0],b[0]));return[snap(lerp(a[1],b[1],p)),snap(lerp(a[2],b[2],p))]};
// Show a sprite growing from its center: p from 0 to 1, for example pop(g,s,cx,cy,ease.back(seg(t,1,1.3)))
const pop=(g,s,cx,cy,p)=>{if(p<=0)return;const w=Math.round(s.cw*p),h=Math.round(s.ch*p),X=Math.round(cx*K-w/2),Y=Math.round(cy*K-h/2);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const c=s.at(Math.min(s.cw-1,x/p|0),Math.min(s.ch-1,y/p|0));if(c)g.dot(X+x,Y+y,c)}};
const scatter=(x,y)=>{let a=Math.imul(x*374761393+y*668265263|0,1274126177);a^=a>>>13;return((Math.imul(a,1103515245)>>>8)&1023)/1023};
// Cuts work in cells: o = result, a = scene before, b = scene after, p = 0 to 1, z = cells per unit
const CUTS={cut:(o,a,b)=>o.set(b),
  iris:(o,a,b,p,W,H,z,[cx,cy]=[W/z/2,H/z/2])=>{cx*=z;cy*=z;const R=Math.hypot(Math.max(cx,W-cx),Math.max(cy,H-cy)),r=p<.5?R*(1-2*p):R*(2*p-1),s=p<.5?a:b;for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++)o[i]=(x-cx)**2+(y-cy)**2<r*r?s[i]:INK},
  wipe:(o,a,b,p,W,H,z)=>{const B=Math.max(1,8*z);for(let y=0,i=0;y<H;y++){const e=p*(W+48*z)-24*z-scatter(7,y/B|0)*24*z;for(let x=0;x<W;x++,i++)o[i]=x-x%B<e?b[i]:a[i]}},
  blocks:(o,a,b,p,W,H,z)=>{const B=Math.max(1,8*z);for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++)o[i]=scatter(x/B|0,y/B|0)<p?b[i]:a[i]},
  up:(o,a,b,p,W,H)=>{const d=Math.round(H*(1-ease.io(p)));for(let y=0;y<H;y++)o.set(y>=d?b.subarray((y-d)*W,(y-d+1)*W):a.subarray((y+H-d)*W,(y+H-d+1)*W),y*W)},
  left:(o,a,b,p,W,H)=>{const d=Math.round(W*(1-ease.io(p)));for(let y=0;y<H;y++){o.set(a.subarray(y*W+W-d,(y+1)*W),y*W);o.set(b.subarray(y*W,(y+1)*W-d),y*W+d)}}};
// film({size:[w,h] in units, bar: height of the caption strip or 0, scenes:[...], music:{...}, fps:24})
// scene: {dur, say:'word key', enter:'iris' or {type,dur,at:[x,y]}, still(g,{w}), draw(g,{t,i,n,w}), cam:t=>[dx,dy], cues:[{t,s:'pop',n:72}]}
//   still = what never moves, drawn once; draw = every frame, t in seconds from the start of the scene, i = frame count at 10 a second for the motion kit, n = i at the end; w = the words of this language
function film({size:[W,H]=[320,180],bar=28,fps=24,scenes,music,line=T.yellow[2]}){bar*=DOT();const V=H-bar,cache=new Map();let end=0;scenes.forEach((s,k)=>{s.t0=end;end+=s.dur;if(typeof s.enter==='string')s.enter={type:s.enter,dur:.4};if(s.enter&&!CUTS[s.enter.type])throw Error('No cut named '+s.enter.type);s.no=k});
  const picture=(s,t,w,L)=>{const g=new Grid(W,V);if(s.still){const key=s.no+L;if(!cache.has(key)){const b=new Grid(W,V);s.still(b,{w});cache.set(key,b)}g.a.set(cache.get(key).a)}s.draw&&s.draw(g,{t,i:Math.floor(t*10+1e-6),n:Math.round(s.dur*10),w});const c=s.cam&&s.cam(t);if(c&&(c[0]||c[1])){const a=g.a.slice(),dx=Math.round(c[0]*K),dy=Math.round(c[1]*K);for(let y=0;y<g.ch;y++)for(let x=0;x<g.cw;x++)g.a[y*g.cw+x]=a[clamp(y+dy,0,g.ch-1)*g.cw+clamp(x+dx,0,g.cw-1)]}return g};
  const caption=(o,str,t)=>{const D=DOT(),L=wrapText(str,W-16),room=Math.floor((bar+3*D)/(13*D));if(L.length>room)MISFIT.add(`caption "${str}" needs ${L.length} lines, the strip holds ${room}`);const top=V+Math.max(5*D,(bar-(L.length*13-5)*D)/2+D);let n=Math.ceil(seg(t,.1,.1+Math.min(.6,str.length*.018))*str.length);L.forEach((l,k)=>{const x=(W-textWidth(l))/2,c=Math.min(n,l.length);n-=l.length+1;if(c>0)text(o,x,top+k*13*D,l.slice(0,c),WHITE)})};
  const frame=(at,w={},L='')=>{const k=Math.max(0,scenes.findLastIndex(s=>at>=s.t0-1e-9)),s=scenes[k],t=at-s.t0,o=new Grid(W,H,INK),b=picture(s,t,w,L),N=b.a.length;if(k&&s.enter&&t<s.enter.dur){const q=scenes[k-1],a=picture(q,q.dur+t,w,L);CUTS[s.enter.type](o.a.subarray(0,N),a.a,b.a,t/s.enter.dur,b.cw,b.ch,K,s.enter.at)}else o.a.set(b.a);
    if(bar){o.rect(0,V,W,1/Math.min(K,1),line);if(s.say)caption(o,w[s.say]??(MISFIT.add('No word for '+s.say),s.say),t)}return o};
  const cues=()=>scenes.flatMap(s=>[...(s.enter&&s.t0?[{t:s.t0,s:'whoosh',dur:s.enter.dur}]:[]),...(s.cues||[]).map(c=>({...c,t:c.t+s.t0}))]);
  return{film:true,W,H,fps,dur:end,count:Math.round(end*fps),scenes,frame,cues,music}}

const SR=48000,hz=m=>440*2**((m-69)/12);let NOISE=1;const noise=()=>{NOISE=Math.imul(NOISE^NOISE>>>15,2246822507)+1|0;return((NOISE>>>0)/2147483648)-1};
class Track{
  constructor(dur){this.n=Math.round(dur*SR);this.L=new Float32Array(this.n);this.R=new Float32Array(this.n);NOISE=1}
  add(t,d,fn,vol=1,pan=0){const i0=Math.round(t*SR),n=Math.round(d*SR),l=vol*Math.min(1,1-pan),r=vol*Math.min(1,1+pan);for(let i=0;i<n&&i0+i<this.n;i++){if(i0+i<0)continue;const v=fn(i/SR,i/n)*Math.min(1,i/96,(n-i)/240);this.L[i0+i]+=v*l;this.R[i0+i]+=v*r}}
  // A tone that slides from a to b hertz. wave: sq, sq5, tri, saw, sin
  tone(t,d,a,b=a,{wave='sq',vol=.2,pan=0,dec=4,vib=0}={}){let ph=0;const W={sq:p=>p<.25?1:-.33,sq5:p=>p<.5?.8:-.8,tri:p=>4*Math.abs(p-.5)-1,saw:p=>1-2*p,sin:p=>Math.sin(p*2*Math.PI)}[wave];this.add(t,d,(s,p)=>{ph+=(a*(b/a)**p)*(1+vib*Math.sin(s*38))/SR;return W(ph%1)*Math.exp(-dec*p)},vol,pan)}
  hiss(t,d,{vol=.2,pan=0,lo=.2,hi=lo,shape=p=>1-p}={}){let y=0;this.add(t,d,(s,p)=>{const k=lo*(hi/lo)**p;y+=k*(noise()-y);return y*shape(p)*(1/Math.sqrt(k))},vol,pan)}
  kick(t,v=.5){this.tone(t,.16,130,42,{wave:'sin',vol:v,dec:3})} snare(t,v=.12){this.hiss(t,.11,{vol:v,lo:.6,shape:p=>(1-p)**2});this.tone(t,.07,210,150,{wave:'tri',vol:v,dec:3})} hat(t,v=.05){this.add(t,.035,(s,p)=>(noise()-noise())*(1-p)**2,v,.25)}
  master(peak=.84,fade=.35){let m=0;for(const c of[this.L,this.R])for(let i=0;i<this.n;i++){c[i]=Math.tanh(c[i]*1.5);m=Math.max(m,Math.abs(c[i]))}const N=fade*SR;for(const c of[this.L,this.R])for(let i=0;i<this.n;i++)c[i]*=peak/m*Math.min(1,(this.n-i)/N);return this}
  wav(file){const b=Buffer.alloc(44+this.n*4);b.write('RIFF',0);b.writeUInt32LE(36+this.n*4,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(2,22);b.writeUInt32LE(SR,24);b.writeUInt32LE(SR*4,28);b.writeUInt16LE(4,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(this.n*4,40);for(let i=0;i<this.n;i++){b.writeInt16LE(Math.round(this.L[i]*32767),44+i*4);b.writeInt16LE(Math.round(this.R[i]*32767),46+i*4)}require('fs').writeFileSync(file,b)}
}
const FX={
  whoosh:(k,c)=>k.hiss(c.t-.04,(c.dur||.4)+.1,{vol:.34,lo:.03,hi:.3,shape:p=>Math.sin(p*Math.PI)}),
  pop:(k,c)=>k.tone(c.t,.09,hz(c.n||72),hz((c.n||72)+9),{wave:'sin',vol:.3,dec:2}),
  ding:(k,c)=>{k.tone(c.t,.35,hz(c.n),hz(c.n),{wave:'sin',vol:.2,dec:5});k.tone(c.t,.2,hz(c.n+12),hz(c.n+12),{wave:'tri',vol:.08,dec:6})},
  click:(k,c)=>{k.hiss(c.t,.018,{vol:.5,lo:.9});k.tone(c.t+.01,.05,1300,700,{wave:'sq5',vol:.1,dec:3})},
  toot:(k,c)=>{for(const[d,l]of[[0,.13],[.18,.34]])for(const n of[69,73,78])k.tone(c.t+d,l,hz(n),hz(n)*.985,{wave:'tri',vol:.11,dec:.7,vib:.006})},
  chug:(k,c)=>{for(let i=0;i<(c.k||6);i++)k.hiss(c.t+i*.16*(1-i*.05),.07,{vol:.17,lo:.25,pan:-.2})},
  puff:(k,c)=>{k.hiss(c.t,.3,{vol:.22,lo:.4,hi:.05});k.tone(c.t,.42,330,85,{wave:'saw',vol:.13,dec:1.5,vib:.05})},
  paper:(k,c)=>k.hiss(c.t,.2,{vol:.28,lo:.35,hi:.8,shape:p=>Math.sin(p*Math.PI)*(.6+.4*Math.sin(p*40))}),
  fix:(k,c)=>[72,76,79,84].forEach((n,i)=>k.tone(c.t+i*.07,.22,hz(n),hz(n),{vol:.1,dec:4})),
  wrench:(k,c)=>{for(let i=0;i<3;i++)k.tone(c.t+i*.12,.05,1900+i*150,1500,{wave:'tri',vol:.34,dec:4,pan:.2})},
  horn:(k,c)=>{for(const n of[43,50,55])k.tone(c.t,.8,hz(n),hz(n),{wave:'saw',vol:.06,dec:1})},
  waves:(k,c)=>k.hiss(c.t,c.dur,{vol:.08,lo:.05,shape:p=>Math.sin(p*Math.PI)*(.6+.4*Math.sin(p*c.dur*3))}),
};
// Music from a few words: {bpm:120, chords:'C Am F G', melody:[notes in eighths, 60 = middle C, 0 = rest], quiet:[[from,to],...] seconds without drums, volume:1}
// One chord lasts 4 beats and the row repeats. Without a melody one is made up from the chords. The last beat holds a closing chord
function playMusic(k,dur,{bpm=120,chords='C Am F G',melody,quiet=[],volume=1}={}){const E=30/bpm,NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11},ch=chords.split(' ').map(c=>{const m=c.match(/^([A-G])([#b]?)(m?)$/);if(!m)throw Error('Unknown chord '+c);const r=48+(NOTE[m[1]]+(m[2]==='#'?1:m[2]==='b'?11:0))%12;return[r,r+(m[3]?3:4),r+7]}),r=dice(chords+bpm),n=Math.round(dur/E),V=volume;
  for(let e=0;e<n;e++){const t=e*E,q=e%8,c=ch[(e>>3)%ch.length],soft=quiet.some(([a,b])=>t>=a&&t<b),last=e>=n-2,m=last?0:melody?melody[e%melody.length]:q%2&&r()<.6?0:c[r()*3|0]+24+(r()<.2?2:0);
    if(!last)for(let i=0;i<2;i++)k.tone(t+i*E/2,E/2,hz(c[(e*2+i)%3]+12),undefined,{wave:'tri',vol:.085*V,dec:3,pan:i?.35:-.35});if(m)k.tone(t,E*.95,hz(m),undefined,{wave:soft?'tri':'sq',vol:(soft?.14:.085)*V,dec:2.4,vib:.003});
    if(q%2===0&&!last)k.tone(t,E*1.2,hz(c[0]-12+(q%4===2&&!soft?7:0)),undefined,{wave:'tri',vol:(soft?.14:.24)*V,dec:2});if(!soft&&!last){if(q%4===0)k.kick(t,.34*V);if(q%4===2)k.snare(t,.08*V);k.hat(t+E/2,.035*V)}}
  const c=ch[(Math.max(0,n-2)>>3)%ch.length];for(const m of[c[0],...c.map(x=>x+12)])k.tone((n-2)*E,dur-(n-2)*E,hz(m),undefined,{wave:'tri',vol:.1*V,dec:2.6})}
function soundtrack(f,file){const k=new Track(f.dur);if(f.music)typeof f.music==='function'?f.music(k,hz):playMusic(k,f.dur,f.music);for(const c of f.cues()){if(!FX[c.s])throw Error('No sound named '+c.s+'. There are: '+Object.keys(FX).join(', '));FX[c.s](k,c)}k.master().wav(file)}
const hasFfmpeg=()=>{try{return require('child_process').spawnSync('ffmpeg',['-version']).status===0}catch{return false}};
// H.264 + AAC. outs = [{width,file}]: the frames are drawn once and written in every size
async function mp4(f,w,L,wav,outs){const{once}=require('events'),[cw,chh]=(g=>[g.cw,g.ch])(f.frame(0,w,L)),a=['-y','-v','error','-f','rawvideo','-pix_fmt','rgba','-s',`${cw}x${chh}`,'-r',f.fps,'-i','-','-i',wav];
  for(const o of outs){const k=o.width/cw;a.push('-map','0:v','-map','1:a','-c:a','aac','-b:a','160k','-vf',`scale=${cw*k}:${chh*k}:flags=neighbor:out_color_matrix=bt709:out_range=tv,format=yuv420p`,'-c:v','libx264','-preset','medium','-crf','19','-tune','animation','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',o.file)}
  const p=require('child_process').spawn('ffmpeg',a,{stdio:['pipe','inherit','inherit']}),done=once(p,'close');for(let i=0;i<f.count;i++){const g=f.frame(i/f.fps,w,L);if(!p.stdin.write(Buffer.from(g.a.buffer)))await once(p.stdin,'drain')}p.stdin.end();const[c]=await done;if(c)throw Error('ffmpeg failed')}
// The film as a clip for gif(): 10 frames a second, no sound
const filmClip=(f,w,L)=>palette({w:f.W,h:f.H,frames:Array.from({length:Math.round(f.dur*10)},(_,i)=>f.frame(i/10,w,L)),ms:Array(Math.round(f.dur*10)).fill(100)},250);
// Frame sheet: n frames of every scene, one row per scene
function filmSheet(f,w,L,n=5){const o=new Grid(n*(f.W+4)+4,f.scenes.length*(f.H+4)+4,INK);f.scenes.forEach((s,j)=>{for(let i=0;i<n;i++)o.put(f.frame(s.t0+s.dur*(i+.5)/n,w,L),4+i*(f.W+4),4+j*(f.H+4))});return o}
