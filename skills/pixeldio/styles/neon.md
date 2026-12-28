# Neon style

A wet city at night, lit only by signs and screens. Everything solid is dark blue or violet; color comes from light. It is not the cozy style with a new palette: if a picture still reads as a sunny scene painted purple, it is wrong.

- **Two worlds of color.** Walls, ground, clothes and machines stay dark (`T`). Signs, tubes, screens and windows use the pure colors in `N`, on about a tenth of the picture. Two lead colors, pink and cyan; yellow, green or violet only as small accents. No pure light color on large areas.
- **Light has a source.** Draw every sign, tube, lamp and screen with `neon()`, which lays two flat rings of its color on what lies behind it. Give signs invented marks or simple pictures, a bowl, a cat, an arrow, not real brands or real letters you cannot place.
- **Rim light.** `finish()` puts pink on the left edge and cyan on the right edge of every character, so they stand out from the dark. A flipped figure has them swapped, which is fine. Nothing else lights them: no sun, no soft shade.
- **Wet ground.** Call `wet()` after the lights and before the characters. Add `glow()` in the color of the light under each lamp.
- **Always night,** or a room without daylight. Sky in 3 or 4 flat bands from near black to magenta at the horizon, no stars or very few.
- **Depth:** far towers are paler and more violet, near ones darker with more lit windows. Fill the space with cables, pipes, fans, antennas, stacked balconies, vending machines, steam.
- **People and animals:** one or two shining things each, such as a visor, a collar, a stripe on a sleeve or shoe, drawn with `neon(g,...,1)` after `finish()`. Animals may be part machine. No blush.
- **Mood:** busy, cool, a little lonely; a warm stand or window makes a good middle. Never gory or cruel.
- **By level:** at coarse use 2 or 3 signs with thick strokes; at fine add thin cables, brackets, vents and small text-like marks on screens.
- **Motion:** a sign goes dark for 2 frames once or twice in the clip (`neon(...,false)`), reflections sway (`wet(...,i,n)`), rain, steam, a screen that changes picture every 6 frames, one drone or train passing far away.

## Style code

After the kit in `SKILL.md`:

```js
style({ink:'#070414',white:'#eafcff',cream0:'#cfd6ff',night:'#120a2e',lamp:'#ffe45c',
  red:'#ff5d7a #c2264f #6e1238',yellow:'#ffd94a #cf8f22 #774519',blue:'#4f8dff #2747b8 #16236b',green:'#35d99a #14866a #0c4a45',
  purple:'#a86bff #6331c9 #371a7d',pink:'#ff6fc0 #c92a86 #6f1560',orange:'#ff9a4d #c65322 #6e2620',wood:'#6b5470 #463452 #281c38',
  gray:'#7d86b8 #474c80 #252850',cream:'#cfd6ff #9298cf #585a96',snow:'#cfd6ff #9298cf #585a96',grass:'#1f7a78 #14505c #0d3044',
  sea:'#1d4f9e #16357a #0f2052',sand:'#5a4a86 #3c3168 #241c48',
  skin1:'#f2b8c6 #c9849f #7e4a78',skin2:'#cf8f9a #9c6079 #5e3760',skin3:'#96647f #6b4464 #3f274b',
  black:'#4a4f8a #262a55 #14153a',brown:'#7d4a63 #4f2c49 #2c1833',silver:'#eafcff #a9b6e6 #6470ad'});
const N={pink:C('#ff3fa4'),cyan:C('#23e5ff'),yellow:C('#ffe45c'),green:C('#3dffa8'),violet:C('#a35bff'),orange:C('#ff8a3d')};
BLUSH=0;KEEP.push(...Object.values(N));
// Rim light: colored cells just inside the outline, one color from the left, another from the right
let RIM=[N.pink,N.cyan];
function rim(g,[a,b]=RIM){const s=g.a.slice(),W=g.cw,q=(x,y)=>x>=0&&x<W&&s[y*W+x];for(let y=0;y<g.ch;y++)for(let x=0;x<W;x++){const c=q(x,y);if(!c||c===INK)continue;const l=q(x-1,y)===INK&&!q(x-2,y),r=q(x+1,y)===INK&&!q(x+2,y);if(l||r)g.dot(x,y,mix(c,l?a:b,K<1?.5:.8))}}
finish=g=>{g.ink();rim(g)};
// Eyes of animals and machines shine
const eye0=eye;eye=(g,...o)=>{const w=WHITE;WHITE=mix(N.cyan,w,.3);eye0(g,...o);WHITE=w};
// Anything that shines: fn(p,color) draws the tube, sign or screen; it gets two flat rings of its own light on what lies behind it. r = reach in units; on = false: switched off
function neon(g,fn,color,r=3,on=true){const p=new Grid(g.w,g.h);fn(p,on?color:mix(color,NAVY,.75));if(!on){g.put(p,0,0);return}
  const R=Math.round(r*K)||(r>1?1:0),D=new Uint8Array(p.a.length);p.a.forEach((c,i)=>{if(!c)return;const X=i%p.cw,Y=i/p.cw|0;for(let j=-R;j<=R;j++)for(let k=-R;k<=R;k++){const d=Math.hypot(j,k),x=X+k,y=Y+j;if(d<=R+.3&&x>=0&&y>=0&&x<p.cw&&y<p.ch){const v=d<=R*.55?2:1,n=y*p.cw+x;if(v>D[n])D[n]=v}}});
  D.forEach((v,n)=>{if(v&&!p.a[n]&&g.a[n])g.a[n]=mix(g.a[n],color,v*.2)});g.put(p,0,0)}
// A row of towers standing on row y, with a few lit windows. t = [edge, wall], paler and more violet when far
function towers(g,y,lo,hi,t,seed,lit=.2){const r=dice(seed);for(let x=-4;x<g.w;){const w=9+r()*13|0,h=lo+r()*(hi-lo)|0;g.rect(x,y-h,w,h,t[1]);g.rect(x,y-h,1,h,t[0]);if(r()<.5)g.rect(x+(w>>1),y-h-5,1,5,t[1]);
  for(let j=y-h+3;j<y-3;j+=4)for(let i=x+2;i<x+w-2;i+=3)if(r()<lit)g.rect(i,j,2,1,[N.cyan,N.pink,N.yellow,N.violet][r()*4|0]);x+=w+(r()<.3?2:0)}}
// Wet ground: every bright color above row y0 comes back below it as broken bars. Call it after the lights and before the characters
function wet(g,y0,depth=24,i=0,n=1,t=.5){const Y0=Math.round(y0*K),H=depth*K,s=g.a.slice(0,Y0*g.cw),lum=c=>Math.max(c&255,c>>>8&255,c>>>16&255);for(let j=0;j<H&&Y0+j<g.ch;j++){const b=Math.floor(j/Math.max(1,K)/2);if(b%3===2)continue;const d=snap(Math.sin(b*1.7+2*Math.PI*i/n)*(1+b/5))*K,y=Y0-2-Math.round(j*3.5);if(y<0)break;
  for(let x=0;x<g.cw;x++){const c=s[y*g.cw+x-d];if(c&&lum(c)>190){const o=(Y0+j)*g.cw+x;g.a[o]=mix(g.a[o],c,t*(1-j/H*.7))}}}}
```

## Sample scene

The order: sky, city, signs, dark ground, stand and its lights, reflections, rain, characters.

```js
// Sample scene: a snack stand by a canal, 192 x 108 units. i, n = frame and number of frames when it moves
function stand(i=0,n=1){
  const W=192,H=108,g=new Grid(W,H),r=dice('stand'),on=!(n>1&&(i===5||i===6||i===9));
  [['#120a2e',22],['#1f0f4a',16],['#3a1466',13],['#6b1a7d',21]].reduce((y,[c,h])=>{g.rect(0,y,W,h,C(c));return y+h},0);   // 1 night sky in flat bands, brightest at the horizon
  g.oval(150,22,11,11,C('#ff7ac0'));for(const y of[24,28,31])g.rect(136,y,30,1,C('#1f0f4a'));
  towers(g,72,20,46,[C('#5a2a86'),C('#47206f')],'far',.08);towers(g,72,10,30,[C('#34206b'),C('#1d1247')],'near',.22);       // 2 far and near city
  neon(g,(p,c)=>{p.rect(33,30,2,22,c);p.rect(37,32,4,2,c);p.rect(37,37,4,2,c);p.rect(37,42,4,2,c)},N.pink);neon(g,(p,c)=>{p.rect(166,42,12,1,c);p.rect(166,48,12,1,c);p.rect(171,42,2,7,c)},N.green,3,on);
  g.rect(0,72,W,36,C('#17103a'));g.rect(0,72,W,1,C('#4a3f8a'));for(let k=0;k<26;k++)g.rect(r()*W,76+r()*30,4+r()*8,1,C('#241a52'));     // 3 dark wet ground
  const s=new Grid(W,H);s.part(T.purple,(p,m)=>p.rect(82,62,48,30,m));s.part(T.gray,(p,m)=>p.poly([[76,62],[84,50],[128,50],[136,62]],m));s.rect(86,66,40,12,C('#ffb45c'));s.rect(86,66,40,2,C('#ffe45c'));   // 4 the stand
  for(const[x,h,c]of[[90,5,N.cyan],[95,7,N.pink],[101,4,N.green],[108,6,N.cyan],[116,7,N.yellow],[121,5,N.pink]])s.rect(x,78-h,3,h,mix(c,INK,.35));s.rect(80,78,52,3,T.gray[1]);s.rect(80,78,52,1,T.gray[0]);for(const x of[88,98,108,118])s.rect(x,83,1,8,T.purple[2]);
  s.ink();g.put(s,0,0);
  neon(g,(p,c)=>{p.line(77,61,84,51,c);p.line(84,51,128,51,c);p.line(128,51,135,61,c)},N.cyan);neon(g,(p,c)=>{p.oval(106,42,6,5,c);p.oval(106,41,4,3,0);p.rect(100,37,13,4,0);p.rect(99,41,15,1,c);p.line(107,40,112,32,c)},N.pink,4);g.rect(106,47,1,4,INK);
  neon(g,(p,c)=>p.rect(84,88,44,1,c),N.violet,2);g.rect(62,58,2,34,INK);g.rect(58,57,10,2,INK);neon(g,(p,c)=>p.rect(59,59,8,1,c),N.yellow,4);
  g.line(0,26,62,58,INK,.5);g.line(64,58,84,50,INK,.5);g.line(128,50,W,30,INK,.5);
  wet(g,93,15,i,n);g.glow(106,97,34,5,.35,N.orange);g.glow(63,95,14,4,.3,N.yellow);
  const q=dice('rain');for(let k=0;k<60;k++){const x=q()*(W+40),y=(q()*H+i*H*2/n)%H;for(let j=0;j<5;j+=1/Math.min(1,K))g.tint(snap(x-(y+j)/2),snap(y+j),N.cyan,.35)}   // 5 rain catches the light
  g.shadow(18,103,20);const p=person({hair:T.black,style:'bun',top:T.yellow,legs:T.blue,shoes:T.gray,reach:[33,30],hold:g=>{g.rect(33,24,6,7,WHITE);g.rect(39,26,2,3,WHITE)}});     // 6 characters, full color, rim light
  neon(p,(q,c)=>q.rect(21,10,8,5,c),N.cyan,1);neon(p,(q,c)=>{q.line(12,27,12,36,c);q.rect(13,42,4,1,c)},N.pink,1);g.put(p,8,51);
  g.shadow(147,104,34);const b=beast({ears:'flop',coat:T.purple,belly:T.cream});neon(b,(q,c)=>q.rect(33,23,7,2,c),N.green,1);g.put(b,134,63,true);
  if(n<2)g.limit();return g}
```
