# Dark fantasy style

Ruins, forests, crypts and lonely roads under a heavy sky. Worn, quiet and uneasy. It is not the cozy style made darker: surfaces are rough, light is scarce, and shapes are broken or bent.

- **Muted colors** (`T`): stone, rust, moss, bone, old wine. One warm light, `EMBER`, is the only strong color, on less than a twentieth of the picture. No clean blue, green or pink.
- **Darkness is shaped by light.** Every scene has 1 to 3 small lights: torch, candle, lantern, window, moon. Paint the scenery, then call `gloom()` with the place of each light; what is far from them sinks into the dark. Keep the subject's outline readable against what is behind it.
- **Rough surfaces.** `finish()` adds worn ticks and a dithered edge between base and dark. Call `rough()` on walls, wood and rock too, and `ink()` on the building that is the subject. Dithering belongs to this style: `dusk()` for the sky, `fog()`, `gloom()`. At coarse these become flat steps.
- **Shapes:** steep roofs, pointed arches, crooked trunks, towers with a broken top, cracks, missing blocks, torn cloth. Nothing perfectly straight or new. Use `stones()` and `deadTree()`.
- **People:** hooded or armored, small sunken eyes, taller than in cozy: `cloaked()` for travelers, monks and witches. For a knight draw a helmet with a dark slit and `T.silver` plates over `person()`. No blush, no big smile. **Animals and monsters:** lean, ears back or pointed, one ember eye.
- **Scale:** the world is bigger than the people. Show a keep, a cliff, a gate or a giant root behind them.
- **Mood without gore:** no blood, wounds, bodies or torture. Unease comes from emptiness, watching eyes, crows, a door left open, a light where nobody should be.
- **By level:** at coarse few big shapes and one light; at fine add cracks, chains, moss lines, stitches, roots.
- **Motion:** slow. Fire changes every 2 frames (`fire(...,i)`), its light breathes by 1 or 2 units (add it to the radius in `gloom()`), fog drifts, a cloak hem or a chain sways, eyes in the dark blink once. Everything else holds still.

## Style code

After the kit in `SKILL.md`:

```js
style({ink:'#0b0b10',white:'#d8cfae',cream0:'#b5a98a',night:'#0d0e16',lamp:'#f09a3a',
  red:'#8e3b34 #5e2526 #35181b',yellow:'#b08a3e #7a5c2a #45331d',blue:'#56687f #384759 #212a38',green:'#66704a #434b34 #272d22',
  purple:'#6b4a63 #452f45 #291d2c',pink:'#9a5f66 #6a3d47 #3f262e',orange:'#b06a34 #7b4423 #472819',wood:'#5d4a3c #3b2e27 #231b19',
  gray:'#77736b #4c4a47 #2b2a2b',cream:'#b5a98a #857a63 #4f483d',snow:'#a9adab #787d80 #474c52',grass:'#4b4c36 #31332a #1e201e',
  sea:'#2f3d42 #1f2a30 #131a20',sand:'#7a6b55 #54493c #332d28',
  skin1:'#c79b7c #93694f #573c33',skin2:'#a5775a #74503d #45302a',skin3:'#70503f #4e372f #302323',
  black:'#3a3a42 #232329 #141419',brown:'#553a2c #38261f #221815',silver:'#9aa0a2 #62686e #363b42'});
const EMBER=C('#f09a3a'),BLOOM=C('#f7cf6a'),B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],bayer=(x,y,v)=>K<1?v>.5:v*16>B4[(y&3)*4+(x&3)]+.5;   // coarse has flat steps, no dither
BLUSH=0;KEEP.push(EMBER,BLOOM);
// Rough surface: worn ticks and a dithered edge between base and dark. It sits on the figure, so it does not flicker when the figure moves
function rough(g,k=.12){const s=g.a.slice(),W=g.cw,low=Object.fromEntries(Object.values(T).flatMap(t=>[[t[1],t[2]],[t[0],t[1]]]));for(let y=0;y<g.ch;y++)for(let x=0;x<W;x++){const c=s[y*W+x],d=low[c];if(!d)continue;const h=Math.imul((x>>1)*73856093^y*19349663,2654435761)>>>0;
  if(h/4294967296<k||((x+y)&1)&&s[(y+1)*W+x]===d)g.dot(x,y,d)}}
finish=g=>{rough(g);g.ink()};
// Sunken eyes: people get a dark socket with a small eye, animals one ember
const eye0=eye,human0=humanEye;
humanEye=(g,x,y,mood='open',skin=T.skin1)=>{if(K<1||mood==='sleep'||mood==='happy')return human0(g,x,y,mood,skin);g.rect(x-1,y,5,4,skin[2]);g.rect(x,y+1,4,2,WHITE);g.rect(x+2,y+1,2,2,INK);if(mood==='tired')g.rect(x,y+1,4,1,skin[2]);if(mood==='worry')g.line(x-1,y,x+3,y-2,INK)};
eye=(g,x,y,mood='open',lid=INK,r=3)=>{if(mood==='sleep')return eye0(g,x,y,mood,lid,r);const q=r*.8;g.oval(x,y,q,q*.8,INK);g.rect(x-q*.5,y-q*.3,q,q*.7,EMBER);g.rect(x,y-q*.3,q*.4,q*.4,BLOOM);if(mood!=='worry')g.line(x-q-1,y-q-.5,x+q,y-q*.5,INK)};
// Hooded figure, 54 x 60, feet at row 57: person() with a torn cloak and longer legs. Takes the same options, plus cloak
function cloaked({cloak=T.black,hold,...o}={}){const p=person({reach:[33,30],...o,top:cloak,hat:null,hold:g=>{
    g.part(cloak,(p,m)=>p.poly([[13,19],[25,20],[28,29],[29,45],[26,43],[23,48],[19,44],[15,49],[12,45],[8,47],[9,30]],m));
    g.part(cloak,(p,m)=>p.poly([[9,21],[7,9],[12,1],[21,0],[29,6],[28,9],[21,8],[18,13],[19,21]],m));g.tint(19,9,INK,.35,9,3);hold&&hold(g)}}),g=new Grid(54,60);g.put(p,0,6);return squash(g,47,-5)}
// Dithered sky or haze between rows y0 and y1, tones from top to bottom
function dusk(g,y0,y1,t){for(let y=y0*K|0;y<y1*K;y++)for(let x=0;x<g.cw;x++){const v=Math.min(t.length-1.001,(y/K-y0)/(y1-y0)*(t.length-1)),n=v|0;g.dot(x,y,t[bayer(x,y,v-n)?n+1:n])}}
// Old masonry: uneven blocks, some worn or missing their edge
function stones(g,x,y,w,h,t=T.gray,seed='wall'){const r=dice(seed);g.rect(x,y,w,h,t[2]);for(let j=0,o=0;j<h;j+=5,o=3-o)for(let i=-o;i<w;){const b=5+r()*6|0,a=Math.max(0,i),e=Math.min(w,i+b-1),H=Math.min(4,h-j);if(e>a){const c=r()<.2?mix(t[1],t[2],.5):t[1];g.rect(x+a,y+j,e-a,H,c);if(r()<.6)g.rect(x+a,y+j,Math.max(1,(e-a)*r()),1,t[0]);if(r()<.35)g.rect(x+a+(e-a)*r()*.7,y+j+H-1,2,1,t[2])}i+=b}}
// Bare tree standing on row y
function deadTree(g,x,y,h,seed='tree',c=C('#14131a')){const r=dice(seed);const b=(x,y,a,l,w)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;g.line(x,y,X,Y,c,w);if(l<4)return;for(const s of[-1,1])if(r()<.92)b(X,Y,a+s*(.3+r()*.5),l*(.6+r()*.2),Math.max(K>1?.5:1,w*.6))};b(x,y,-1.6+r()*.2,h*.36,4)}
// Fire: base at row y, 3 poses. Draw it, then give its place to gloom()
function fire(g,x,y,i=0,s=1){const k=[0,1,2,1][i>>1&3],f=(w,h,c,d)=>g.poly([[x-w,y],[x-w*.8,y-h*.45],[x+d-w*.2,y-h],[x+w*.5,y-h*.5],[x+w,y]].map(([a,b])=>[a,b]),c);f(4*s,(11+k)*s,T.red[0],k-1);f(3*s,(8+k)*s,EMBER,1-k);f(1.6*s,4.5*s,BLOOM,0)}
// Darkness closes in: everything outside the lights sinks toward black in dithered steps, and what is near turns warm. lights = [[x,y,radius,color],...], color only when it is not fire
function gloom(g,lights,depth=.45,warm=.2){for(let y=0;y<g.ch;y++)for(let x=0;x<g.cw;x++){const i=y*g.cw+x,c=g.a[i];if(!c)continue;let d=9,h=EMBER;for(const[a,b,r,t=EMBER]of lights){const e=Math.hypot(x/K-a,(y/K-b)*1.25)/r;if(e<d){d=e;h=t}}const v=Math.max(0,Math.min(2.99,(d-.45)*2.6)),n=(v|0)+(bayer(x,y,v%1)?1:0);
  g.a[i]=n?mix(c,INK,depth*n/3):bayer(x,y,(.55-d)*3)?mix(c,h,warm):c}}
// Low fog in dithered banks that drift and come back
function fog(g,y0,y1,i=0,n=1,color=C('#6d6a70'),seed='fog'){const r=dice(seed);for(let k=0;k<7;k++){const p=r(),cx=r()*g.w+7*Math.sin(2*Math.PI*(i/n+p)),cy=y0+r()*(y1-y0),a=22+r()*26,b=2+r()*3;for(let y=(cy-b)*K|0;y<=(cy+b)*K;y++)for(let x=(cx-a)*K|0;x<=(cx+a)*K;x++){const d=Math.hypot((x/K-cx)/a,(y/K-cy)/b);if(d<1&&bayer(x,y,(1-d)*.8)){const o=g.at(x,y);if(o)g.dot(x,y,mix(o,color,.35))}}}}
```

## Sample scene

The order: sky, far peaks, ground, building, fog and fire, `gloom()`, and the characters last, in full color.

```js
// Sample scene: a ruined chapel at dusk, 192 x 108 units. i, n = frame and number of frames when it moves
function chapel(i=0,n=1){
  const W=192,H=108,g=new Grid(W,H),r=dice('chapel');
  dusk(g,0,74,['#0f1018','#1c1b27','#2f2733','#523539','#7a4a3c'].map(C));g.oval(150,20,10,10,C('#d8cfae'));g.oval(147,17,3,2,C('#b8ae90'));g.oval(154,24,2,2,C('#b8ae90'));    // 1 heavy sky, last light at the horizon
  g.poly([[0,74],[0,52],[14,40],[22,50],[34,34],[46,54],[60,46],[78,66],[96,74]],C('#332b3a'));g.poly([[96,74],[118,54],[128,60],[140,44],[156,58],[170,42],[184,54],[W,48],[W,74]],C('#2b2532'));       // 2 broken peaks, a keep on one of them
  for(const[x,h]of[[27,13],[33,20],[39,11]]){g.rect(x,38-h+4,5,h,C('#332b3a'));g.poly([[x-1,42-h],[x+2.5,34-h],[x+6,42-h]],C('#332b3a'))}g.rect(35,27,1,2,EMBER);
  g.rect(0,74,W,34,T.grass[1]);for(let k=0;k<70;k++){const x=r()*W,y=76+r()*31;g.rect(x,y,2+r()*4,1,r()<.5?T.grass[0]:T.grass[2])}g.poly([[92,108],[104,92],[118,92],[132,108]],T.sand[2]);              // 3 trodden ground
  deadTree(g,178,82,44,'a');deadTree(g,62,78,26,'c',C('#1c1920'));
  const s=new Grid(W,H);stones(s,82,54,52,38,T.gray,'w');stones(s,122,30,16,62,T.gray,'t');s.part(T.purple,(p,m)=>p.poly([[76,56],[92,34],[122,34],[122,56]],m));s.poly([[120,30],[124,24],[127,28],[131,20],[134,27],[140,30]],T.gray[2]);  // 4 the chapel, tower broken off
  for(let k=0;k<26;k++){const x=80+r()*40,y=37+r()*17;if(s.get(x,y)===T.purple[1])s.rect(x,y,3,1,T.purple[2])}s.poly([[92,40],[96,37],[101,41],[98,46],[93,45]],INK);
  s.rect(103,70,12,22,INK);s.oval(109,70,5.5,6,INK);s.rect(105,72,8,20,T.orange[2]);s.rect(88,64,7,11,INK);s.oval(91,64,3,4,INK);s.rect(89,64,5,10,EMBER);s.rect(91,61,1,14,INK);s.rect(88,68,7,1,INK);s.rect(128,44,4,8,INK);rough(s,.06);s.ink();g.put(s,0,0);
  for(const[x,y,h]of[[34,90,9],[50,85,7],[150,84,7]]){g.shadow(x-1,y,9);g.part(T.gray,(p,m)=>{p.rect(x,y-h,7,h,m);p.oval(x+3,y-h,3,2,m)},false);g.rect(x+2,y-h+2,3,1,T.gray[2])}
  fog(g,84,100,i,n);g.rect(119,82,2,12,T.wood[2]);fire(g,120,82,i,.8);
  const t=[0,1,2,1][i>>1&3];gloom(g,[[120,80,46+t],[91,69,22],[36,72,34+t/2],[150,20,44,C('#8d8fa3')]]);                                                                      // 5 darkness, before the characters
  const c=cloaked({hair:T.black,legs:T.brown,shoes:T.wood,cloak:T.red,reach:[36,34],hold:g=>{g.rect(35,30,1,4,INK);g.rect(33,23,6,8,INK);g.rect(34,24,4,6,BLOOM);g.rect(35,25,2,5,EMBER)}});g.shadow(16,105,24);g.put(c,8,47);             // 6 characters
  g.shadow(146,105,34);g.put(beast({ears:'up',coat:T.gray,belly:T.snow,snout:5,tail:'down'}),134,63,true);
  for(const[x,y]of[[104,14],[116,9],[71,20]])for(const d of[-1,1]){g.line(x,y,x+d*3,y-(i>>2&1?0:2),INK);g.rect(x,y,1,1,INK)}
  if(n<2)g.limit();return g}
```
