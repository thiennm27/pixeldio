# Motion: looping clips, GIF, sprite sheets

Read this only when something has to move. `SKILL.md` and the style file come first: their rules, levels, colors and code hold here too. With Node, `code/run.js` loads the code below with the rest: write `make('lake',w=>clip({...}))` and run it as in `SKILL.md` section 4, `sheet` for a look at the frames, nothing for the GIF. In a page, put in this order: both code blocks of `SKILL.md`, the style code if the style has any, then the code below. Nothing needs installing.

## Rules that keep the look in motion

1. **Whole cells only.** Every offset goes through `snap()` or `swing()`. No rotating, scaling, blurring or fading a sprite, and no in-between positions. To turn a limb, draw it again in its new pose.
2. **Same character in every frame.** Write each character as one function that takes a pose, and call it again for each frame with the same colors, clothes and sizes. Only the pose arguments change. Never redraw a frame from scratch.
3. **Held poses.** A few clear poses, each kept 2 to 6 frames with `hold()`, look better than many small steps. A raised arm passes one pose in between. Only walking, rain and scrolling change every frame.
4. **A clean loop.** Frame `n` would be frame 0 again, so count with `i/n`, never `i/(n-1)`. Everything repeats a whole number of times in the clip: walks (8 frames each), swings, drops, scrolled widths. Choose `n` divisible by 8; 24 suits most clips.
5. **Feet stay put.** A foot on the ground moves back exactly as fast as the ground. People walk 4 units a frame, so on the spot the ground scrolls 4 units a frame. Breathing and bounce use `squash()`, which leaves the feet alone.
6. **Quiet picture, one hero.** One clear action, two or three small background motions (smoke, glints, a tail, a blink), and the rest stands still. Neighbors don't move in step: give them other phases.
7. **One palette.** `clip()` limits the colors over all frames together. Don't call `limit()` on single frames.

| Motion | Frames of 80 to 100 ms | How far |
|---|---|---|
| Breathing | 2 poses, 6 to 12 frames each | 1 unit, `squash` at the waist |
| Blink | closed 2 frames, at most once a second | eye only, `blink` |
| Walk | 8 per cycle | `walkPerson` 4 units a frame, `walkBeast` 2 |
| Wave | 12 | `WAVE`; the elbow stays, the hand moves |
| Tail, ears | 4 to 8 per pose | 2 units |
| Tree, flag, plant | 1 or 2 swings a clip | 1 to 3 units at the top, `lean` |
| Boat, floating thing | 2 poses, 6 to 12 frames each | 1 or 2 units |
| Rain, snow, smoke, water | the whole clip | `rain`, `flakes`, `smoke`, `waves` |
| Lamp, star, neon | 1 or 2 of them, dark for 2 frames | color only |

At coarse, use 100 to 120 ms and moves of at least 2 units, or nothing seems to happen. At fine, keep the same units; don't add in-between steps.

Your own character needs the same: a function such as `robot({arm:[x,y],step,mood})`, built from `part()` calls, `finish()`, then the eye. For a walk, take the feet from `gait(i)` for one leg and `gait(i+4)` for the other: distance from the middle and lift, in units. For a wave, keep the elbow beside the body and move the hand between two spots clear of the face, starting and ending in the resting pose.

## Motion kit

```js
// Swing that closes its loop: times = whole number of swings in the clip, amp in units
const swing=(i,n,amp,times=1,phase=0)=>snap(amp*Math.sin(2*Math.PI*(i*times/n+phase)));
// Held poses: hold(i,[pose,frames],[pose,frames],...) gives the pose for frame i and starts over at the end
const hold=(i,...L)=>{i%=L.reduce((s,e)=>s+e[1],0);for(const[p,f]of L){if(i<f)return p;i-=f}};
// Eyes: closed for 2 frames, once or twice in the clip; at = frames where a blink starts
const blink=(i,at,mood='open')=>at.some(a=>i===a||i===a+1)?'sleep':mood;
// Bend a plant, flag or cloth: the top moves d units sideways, the foot stays, rows shift by whole cells
function lean(g,d){const o=new Grid(g.w,g.h);for(let y=0;y<g.ch;y++){const s=Math.round(d*K*(1-y/g.ch));for(let x=0;x<g.cw;x++){const c=g.at(x-s,y);if(c)o.dot(x,y,c)}}return o}
// Walk on the spot, 8 frames to a cycle: the ground moves back 4 units a frame, or the walker moves on 4 units a frame
const STEP=4,gait=p=>[[8,0],[4,0],[0,0],[-4,0],[-8,0],[-4,2],[0,4],[4,2]][(p%8+8)%8];
function walkPerson(i,o={}){const[a,u]=gait(i),[b,v]=gait(i+4),g=person({reach:[21-snap(a*.75),35],far:[23-snap(b*.75),35],...o,stride:[3+a,u,b-3,v]});return i%4?g:squash(g,32,1)}
function walkBeast(i,o={}){const s=k=>{const[d,l]=gait(i+k);return[d/2,l/2]},g=beast({wag:hold(i,[0,2],[-2,2],[0,2],[2,2]),...o,stride:[s(0),s(2),s(4),s(6)]});return i%4?g:squash(g,30,1)}   // 2 units a frame; next to a walking person use walkBeast(i*2), 4 units a frame
// Waving, 12 frames: reach: hold(i,[[31,31],6],...WAVE,[[31,31],6])
const WAVE=[[[38,22,26,29],1],...[0,1].flatMap(()=>[[[41,14,28,26],3],[[36,11,28,26],2]]),[[38,22,26,29],1]];
// Rain that loops: each drop falls the full height a whole number of times. dry = [[x,y,w,h],...]: places under a roof
function rain(g,i,n,{count=70,falls=2,len=5,color=WHITE,t=.35,seed='rain',top=0,h=g.h,dry=[]}={}){const r=dice(seed),H=h+len;for(let k=0;k<count;k++){const x0=r()*(g.w+H/2),f=falls+(k%3===0),y=(r()*H+i*f*H/n)%H;for(let j=0;j<len;j++){const Y=y-len+j;const X=snap(x0-Y/2),Z=snap(top+Y);if(Y>=0&&!dry.some(([a,b,w,q])=>X>=a&&X<a+w&&Z>=b&&Z<b+q))g.tint(X,Z,color,t)}}}
// Snow, petals, leaves: slow fall with a sideways swing
function flakes(g,i,n,{count=40,color=WHITE,size=1,seed='snow',h=g.h}={}){const r=dice(seed);for(let k=0;k<count;k++){const x=r()*g.w,p=r(),y=(r()*h+i*h/n)%h;g.rect(snap(x+3*Math.sin(2*Math.PI*(i/n+p))),snap(y),size,size,color)}}
// Smoke or steam: one joined ribbon that rises, paler toward the top. x,y = mouth of the chimney or cup; give several ribbons different phases
function smoke(g,x,y,i,n,{h=26,w=2,amp=2,waves=1,color=T.gray[0],drift=0,t=.85,phase=0}={}){for(let j=0;j<h*K;j++){const u=j/(h*K),s=snap(amp*Math.min(1,u*3)*Math.sin(2*Math.PI*(u*h/14-i*waves/n+phase))+drift*u*u),W=w*(1+u)*Math.min(1,(1-u)*4);g.tint(snap(x+s-W/2),y-j/K,color,t*(1-u*.5),W,1/K)}}
// Glints on water: short bars that slide a little and change length. Call it over painted water, rows y0 to y1
function waves(g,y0,y1,i,n,{x0=0,x1=g.w,count=26,color=C('#dff7f2'),seed='sea'}={}){const r=dice(seed);for(let k=0;k<count;k++){const p=r(),y=y0+r()*(y1-y0),l=3+r()*5,x=x0+r()*(x1-x0-l),s=Math.sin(2*Math.PI*(i/n+p));if(s>-.75)g.rect(snap(x+2*Math.sin(2*Math.PI*(i/n+p+.25))),snap(y),snap(Math.max(1,l+2*s)),1,color)}}
// Shift a strip sideways and wrap it: road, hills, clouds. The grid s must tile; over the clip it must move a whole number of widths: beside a walking person make it 4*n units wide, or half of that
function scroll(g,s,x,y){x=((x%s.w)+s.w)%s.w;for(let X=-x;X<g.w;X+=s.w)g.put(s,snap(X),y)}

// A clip: layers are drawn back to front on one grid. g=>... stands still and is drawn once; (g,i,n)=>... is drawn for every frame
// ms = time per frame, one number or a list (steps of 10). The same n frames always give the same clip, so a clip can be drawn again later
function clip({w,h,n=16,ms=80,fill=0,layers,colors}){const F=[],still=new Grid(w,h,fill);let s=0;while(layers[s]&&layers[s].length<2)layers[s++](still);
  for(let i=0;i<n;i++){const g=new Grid(w,h);g.a.set(still.a);for(const f of layers.slice(s))f(g,i,n);F.push(g)}
  return palette({w,h,frames:F,ms:Array.from({length:n},(_,i)=>Math.max(20,Math.round((Array.isArray(ms)?ms[i%ms.length]:ms)/10)*10))},colors)}
// One palette for all frames, or colors flicker
function palette(c,n){const L=c.frames[0].a.length,all=new Grid(1,1);all.a=new Uint32Array(L*c.frames.length);c.frames.forEach((f,i)=>all.a.set(f.a,i*L));all.limit(n);c.frames.forEach((f,i)=>f.a=all.a.slice(i*L,(i+1)*L));return c}
// Numbers to read before you show it: seam = cells that change from the last frame to the first; it should be close to step (usual) and not above max
function check(c){const F=c.frames,d=F.map((f,i)=>{const p=F[(i||F.length)-1];return f.a.reduce((s,v,j)=>s+(v!==p.a[j]),0)}),s=d.slice(1).sort((a,b)=>a-b);
  return{frames:F.length,seconds:c.ms.reduce((a,b)=>a+b)/1000,colors:new Set(F.flatMap(f=>[...new Set(f.a)])).size,seam:d[0],step:s[s.length>>1],max:s[s.length-1],holes:Math.max(...F.map(f=>f.holes()))}}
// GIF that loops forever. width in pixels, a whole multiple of the cells. Gives bytes for a file or a Blob
function gif(c,width=c.frames[0].cw){const F=c.frames,w=F[0].cw,h=F[0].ch,k=width/w;if(k%1||k<1)throw Error('Width must be a multiple of '+w);
  const P=new Map([[0,0]]);for(const f of F)for(const v of f.a)if(!P.has(v))P.set(v,P.size);if(P.size>256)throw Error('Too many colors');
  const clear=F.some(f=>f.holes()),bits=Math.max(2,Math.ceil(Math.log2(P.size))),o=[],b=(...v)=>{for(const x of v)o.push(x&255)},s=v=>b(v,v>>8),str=t=>{for(const x of t)o.push(x.charCodeAt(0))};
  str('GIF89a');s(w*k);s(h*k);b(0xf0|bits-1,0,0);const T3=[...P.keys()];for(let i=0;i<1<<bits;i++){const v=T3[i]||0;b(v,v>>8,v>>16)}b(33,255,11);str('NETSCAPE2.0');b(3,1,0,0,0);
  F.forEach((f,n)=>{const p=n&&!clear?F[n-1].a:null;let x0=0,y0=0,x1=w-1,y1=h-1;   // after the first frame, only the box that changed
    if(p){x0=w;y0=h;x1=y1=-1;f.a.forEach((v,i)=>{if(v!==p[i]){const x=i%w,y=i/w|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}});if(x1<0)x0=y0=x1=y1=0}
    b(33,249,4,(clear?2:1)<<2|1);s(c.ms[n]/10);b(0,0,44);s(x0*k);s(y0*k);s((x1-x0+1)*k);s((y1-y0+1)*k);b(0,bits);
    const out=[];let acc=0,len=0,size=bits+1,next=(1<<bits)+2,D=new Map(),cur=-1;const put=v=>{acc|=v<<len;len+=size;while(len>7){out.push(acc&255);acc>>>=8;len-=8}};put(1<<bits);
    for(let y=y0*k;y<(y1+1)*k;y++)for(let x=x0*k;x<(x1+1)*k;x++){const i=(y/k|0)*w+(x/k|0),v=p&&p[i]===f.a[i]?0:P.get(f.a[i]);if(cur<0){cur=v;continue}
      const key=cur<<8|v,q=D.get(key);if(q!==undefined){cur=q;continue}put(cur);if(next<4096){D.set(key,next);if(next++===1<<size)size++}else{put(1<<bits);D=new Map();size=bits+1;next=(1<<bits)+2}cur=v}
    put(cur);put((1<<bits)+1);if(len)out.push(acc&255);for(let i=0;i<out.length;i+=255){const q=out.slice(i,i+255);b(q.length,...q)}b(0)});
  b(59);return Uint8Array.from(o)}
// Sprite sheet: one row per clip, all frames the same size. Gives the sheet as a Grid and the notes that go with it. set = {idle:clip, walk:clip}
function sheet(set,scale=1){const N=Object.keys(set),A=N.map(k=>set[k]),w=Math.max(...A.map(c=>c.w)),h=Math.max(...A.map(c=>c.h)),cols=Math.max(...A.map(c=>c.frames.length)),g=new Grid(w*cols,h*N.length);
  A.forEach((c,r)=>c.frames.forEach((f,i)=>g.put(f,i*w+snap((w-c.w)/2),r*h+h-c.h)));const W=g.cw/cols*scale,H=g.ch/N.length*scale;
  return{grid:g,info:{frameWidth:W,frameHeight:H,columns:cols,rows:N.length,scale,order:'left to right, one animation per row, top row first',anchor:'bottom center',animations:Object.fromEntries(N.map((k,r)=>[k,{row:r,frames:set[k].frames.length,ms:set[k].ms,loop:true}]))}}}
// Browser: play a clip on a canvas; stands still when the window is hidden or reduced motion is on. Returns a stop function
function play(cv,c,scale=2){let i=0,t;const tick=()=>{if(!document.hidden){show(cv,c.frames[i],scale);if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;i=(i+1)%c.frames.length}t=setTimeout(tick,c.ms[i])};tick();return()=>clearTimeout(t)}
// Node: writes name.gif, and for a set name.png with name.json
function saveGif(c,file,width){require('fs').writeFileSync(file,gif(c,width))}
function saveSheet(set,name,scale=1){const s=sheet(set,scale);save(s.grid,name+'.png',s.grid.cw*scale);require('fs').writeFileSync(name+'.json',JSON.stringify({image:name.split('/').pop()+'.png',...s.info},null,1))}
```

Sample clip, cozy. The sample scenes for neon and dark take a frame number and the number of frames, so they move like this: `clip({w:192,h:108,n:24,ms:100,layers:[(g,i,n)=>g.put(stand(i,n),0,0)]})`. Layers go from back to front; what stands still in front of something that moves is its own layer.

```js
// Sample clip: a cabin by a lake, 24 frames of 100 ms
function lake(){
  const W=192,H=108,pine=(g,x,y,h)=>{const t=new Grid(24,h+4);t.rect(11,h,2,4,T.wood[2]);for(let k=0;k<3;k++)t.part(T.green,(p,m)=>p.poly([[2+k*2,h-k*h/4],[12,h*.55-k*h/4],[22-k*2,h-k*h/4]],m));return t};
  const cabin=g=>{g.shadow(20,82,54);g.part(T.wood,(p,m)=>p.rect(24,56,44,26,m));for(const y of[62,69,76])g.rect(24,y,44,1,T.wood[2]);g.rect(56,34,7,14,T.gray[1]);g.rect(55,33,9,2,T.gray[2]);g.part(T.red,(p,m)=>p.poly([[18,57],[28,40],[64,40],[74,57]],m));g.rect(31,64,9,18,T.brown[1]);g.rect(49,63,12,9,LAMP);g.rect(54,63,1,9,T.wood[2])};
  return clip({w:W,h:H,n:24,ms:100,fill:C('#bfe8ef'),layers:[
    g=>{for(const[x,h]of[[30,26],[92,38],[150,24],[186,34]])g.poly([[x-46,54],[x,54-h],[x+46,54]],C('#a9d3dd'));g.rect(0,54,W,30,T.sea[0]);g.rect(0,66,W,18,T.sea[1])},   // still: far and water
    (g,i,n)=>{const s=new Grid(W,14);for(const[x,y]of[[30,8],[120,6]]){s.oval(x,y,12,3,WHITE);s.oval(x-3,y-3,6,4,WHITE)}g.put(s,snap(i<n/2?i/6:(n-i)/6),4)},                 // clouds drift out and back
    (g,i,n)=>{waves(g,56,82,i,n);const y=58+hold(i,[0,6],[1,6]);g.part(T.orange,(p,m)=>p.poly([[124,y],[150,y],[146,y+6],[128,y+6]],m),false);g.rect(136,y-18,1,18,T.wood[2]);g.poly([[138,y-18],[138,y-2],[148,y-2]],WHITE);g.rect(126,y+6,22,1,C('#dff7f2'))}, // water, boat
    g=>{g.poly([[0,80],[80,80],[130,86],[W,84],[W,H],[0,H]],T.grass[1]);g.rect(0,98,W,10,T.grass[2]);cabin(g)},   // near land goes over the water
    (g,i,n)=>{smoke(g,59.5,32,i,n,{h:26,drift:10,waves:2});for(const[x,y,h,p]of[[4,84,30,0],[166,92,36,.3],[180,90,26,.6]]){g.shadow(x+4,y,14);g.put(lean(pine(g,x,y,h),swing(i,n,1.4,1,p)),x-1,y-h-4)}},
    (g,i,n)=>{g.shadow(84,102,20);g.put(squash(person({hair:T.black,style:'bun',top:T.yellow,legs:T.blue,mood:blink(i,[4]),reach:hold(i,[[31,31],6],...WAVE,[[31,31],6])}),32,hold(i,[0,6],[1,6])),74,50);
      g.shadow(148,103,30);g.put(beast({pose:'sit',cat:true,mood:blink(i,[15]),wag:hold(i,[0,6],[-2,6],[0,6],[2,6])}),134,62)}]})}
```

## Output

```js
detail('medium');const c=lake();console.log(check(c));
saveGif(c,'lake.gif',960);                    // width in pixels, a whole multiple of the cells
const hero=f=>clip({w:54,h:54,n:8,ms:100,layers:[(g,i)=>g.put(f(i),0,0)]});       // no fill: empty background
saveSheet({idle:hero(i=>squash(person(),32,i>3?1:0)),walk:hero(i=>walkPerson(i))},'hero');   // hero.png and hero.json, 1 pixel per cell
```

- **GIF** for chats, pages and posts: 480 to 960 pixels wide keeps it under about 1 MB. A still background keeps it small; a scrolling one or heavy rain makes it bigger. Colors stay exact up to 255.
- **Sprite sheet**: one row per animation, all frames the same size, feet on the same line, empty background. Keep it at 1 pixel per cell and enlarge it later by a whole number without smoothing. The JSON gives frame size, rows, number of frames, time per frame and order; hand over both files. Walks are drawn on the spot: tell the user to move the figure 4 units (4 x the cells per unit) per frame.
- **In an app or page**: `play(canvas,clip,scale)`. It stops when the window is hidden or reduced motion is on.
- For MP4, sound or several scenes, read `film.md`. Keep the script: the same script always draws the same frames.

## Before showing it

1. Read `check()`: `holes` is 0 for a scene, `colors` at most 255, `seam` not above `max`. If `seam` is far above `step` and nothing changes pose there, some motion doesn't close.
2. Save a few frames side by side with `save(sheet({all:clip}).grid,'frames.png')` and look at them in order, then at the last beside the first. Does a foot slide, a part jump, a color flicker, a hand cover the face, the figure change size?
3. Tell the user the size in pixels, the length in seconds, and what moves.
