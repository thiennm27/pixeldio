---
name: "pixeldio"
description: "Draw side-view pixel art in code, in three styles: cozy 16-bit (default), neon cyberpunk and dark fantasy. Mascots, people, animals, objects, vehicles, scenery and interiors, at a coarse, medium or fine level of detail and in any output size up to 4K, as a still picture, a looping GIF, a sprite sheet or a short film (MP4) with captions and music, with words in one or more languages. Use when asked for pixel art, a pixel mascot, or a pixel scene, animation or video for an app or site. Before drawing anything new, it first asks the user for the kind (still, GIF or short video), size, detail level and language."
license: MIT, except code/letters/zh-*.b64 (SIL Open Font License 1.1)
---

# Pixeldio

Side-view pixel art, drawn in code: chunky square pixels, an outline around characters, a few flat tones per color. This file holds what all styles share. Reply to the user in their own language.

What to draw, where it is set and what happens in it are yours to invent, so vary them. Pick a setting that fits the request; use a particular country or city only when the user names it. Characters and objects must be original designs; never redraw a copyrighted character.

## 0. Stop and ask first

**A new picture, GIF or video starts with a question, not with a drawing.** Your first reply is that question and nothing else: write no script, run no command and read no other file before the user has answered. A short request such as "draw a pixel art café on a rainy night" leaves everything below open, so it always gets the question.

Ask for what the request leaves open, all in one message, in the user's language:

- **Kind:** a still picture (recommended), a moving picture (looping GIF) or a short video with music (MP4). "Draw" or "make pixel art" alone names no kind; "picture", "GIF", "animation", "video", "icon" or "sprite sheet" does.
- **Output size:** Full HD (recommended), 4K, upright for phones, or square; for an icon, 1024 px.
- **Detail level:** medium (recommended), fine or coarse. Recommend fine for 4K or a poster.
- **Language of the words,** if any will appear, a shop sign included: the user's own (recommended), English, several, or no words.

If you have a tool that shows questions with choices to tap (such as AskUserQuestion), use it. Otherwise write the choices as a short numbered list, and say that "ok" takes the recommended ones. Then end your turn and wait.

These are at most four questions, so they fit one form. Put any other question the design depends on, such as a name for the sign, in the same message as an optional line.

A user who said nothing about kind, size or level has **not** left it to you. Skip the question only when:

- the request already names every open point;
- the user says to decide yourself ("you decide", "anything", "tùy em");
- it is a change to a picture whose settings are known: keep them;
- nobody can answer, as in a scheduled run.

In the last case and when the user leaves it to you, take the recommended values and say which. Make only what was asked: no extra GIF beside a still picture; offer it in a line.

## 1. Pick a style and read its file

| Style | When | Read |
|---|---|---|
| Cozy, the default | no style named; cute, warm, everyday, for children, app mascots | `styles/cozy.md` |
| Neon | cyberpunk, neon, futuristic city, hacker, synthwave, club | `styles/neon.md` |
| Dark | dark fantasy, gothic, grim, dungeon, horror, medieval ruins | `styles/dark.md` |

Always read that one file, in this skill's folder, before you draw, and no other style. It holds the colors, the light, the mood and a sample scene. Where it differs from this file, the style file wins. Use one style per picture and say which one you used. If the user asks for a style that is not here, use the nearest one, and say so.

Read more only when it is needed: a still picture without words needs neither of these.

| Read | When |
|---|---|
| `text.md` | words appear in the picture, or it is made in several languages |
| `motion.md` | a GIF, a sprite sheet or any moving picture |
| `film.md`, with `text.md` | a video: several scenes, music, MP4 |

## 2. Detail level and output size

These are two separate choices. The level sets how much is drawn; the output size only sets how large each cell is shown. The user picks both in section 0; the table helps you recommend. Call `detail()` once, before anything else, and keep one level in the whole picture.

| Level | Use it for | Character |
|---|---|---|
| `coarse`: chunky, retro, 8-bit (Vietnamese: thô) | small icons, emoji, pictures seen small | 2 tones, block eyes, big shapes only: even positions and sizes, nothing under 2 units, no ring around large eyes |
| `medium`: the normal look (vừa) | everything else | 3 tones, round eyes, a few small details |
| `fine`: detailed, sharp (mịn) | posters, large hero pictures, close-ups | 5 tones, rounder edges, half-unit lines |

All positions and sizes in these files are in **units**, and a unit is half a cell at coarse, 1 cell at medium and 2 cells at fine. So the plan stays the same at every level, and only the detail changes. A finer picture is drawn with more in it, not enlarged: at fine, give each of your own objects two or more half-unit details in its light or dark tone (`line(...,.5)`, `rect` with .5), such as seams, planks, folds, veins, rivets, stitching or grass blades. Without them it looks empty beside `person()`. The kit's helpers already adapt.

| Output | Grid in units | PNG width |
|---|---|---|
| Full HD, 720p or 4K, scene or video frame | 320 x 180 | 1920, 1280 or 3840 |
| Full HD, one or two characters | 192 x 108 or 160 x 90; with a wide view 240 x 135 (not at coarse) | 1920 |
| Upright phone | 180 x 320 street, 135 x 240 one house (not at coarse), 108 x 192 one character | 1080 |
| Square post | 180 x 180 or 108 x 108 | 1080 |
| App icon | 64 x 64 | 1024 |

In a script, `size=4k` picks the width: 720p, 1080p, 1440p or 4k, counted on the short side. 320 x 180, 180 x 320, 160 x 90 and 180 x 180 fit all of them at every level; for the others the run names the sizes that fit. A larger size of the same picture is only a new run and looks the same, only sharper on a big screen; for more to see in it, choose a finer level.

These grids fit all three levels with whole cells. For another size, choose a grid whose cells divide the wanted width and height exactly; if none does, draw slightly larger and crop. A sprite to paste keeps an empty background.

## 3. Rules for every style

1. **One grid.** Draw on a small grid, then scale by a whole number only, with `image-rendering: pixelated`. No second pixel size, anti-aliasing, blur, smooth gradient or CSS rotation.
2. **Outline.** Characters, whatever they hold, and an object that is the subject of the picture get a 1-cell outline: call `finish(g)` after all parts and before the face. Scenery, furniture and other props get none. Whiskers, cords, steam and wind lines go on after it, or they turn into thick black bars. The outline fills narrow gaps, so between two legs leave either no gap or at least 3 cells.
3. **Flat tones.** Light on top and left, dark along the bottom. Draw each body part with `part()`, so that overlapping parts of one color stay apart. The far arm and legs are one tone darker.
4. **Readable silhouettes.** Things differ in shape, not only in color. Filled solid black, each should still be recognizable.
5. **Eyes give life.** Animals, and vehicles or objects that are characters: one big eye, `eye()`, inside the head and clear of the nose and the outline. People: `humanEye()`, with no ring, because a ring on skin reads as glasses. People under 20 cells tall: a face in skin color with one ink cell for the eye. Ordinary objects and passing traffic have no face.
6. **Fill the frame.** Paint the whole background first: no cell stays empty, except around a sprite made to be pasted. A single character is at least half the picture's height; in a group scene people are a quarter to a third of it. A scene has a far, a middle and a near layer, and at least six different things in it. An icon needs only the character and a simple ground.
7. **Everything stands on something.** Put `shadow()` under each foot, base and wheel. Behind a counter, the body goes down to the counter's edge. Swimming and flying things need open space around them.
8. **No even repetition.** Seeded randomness, uneven gaps, never two identical houses, windows, trees or people in one picture.
9. **Few colors.** Stay on the tones in `T` and mixes of them: about 60 colors in a picture, up to 160 at fine. Call `limit()` last; it knows the level.
10. **Little motion.** Whole cells only: bobbing, blinking, swaying. Stop when the window is hidden or reduced motion is on.
11. **Weather.** Rain is slanted strokes 3 to 6 units long, tinted about 35%, drawn before the characters, and none under a roof. Steam and smoke are one joined, wavy shape, 2 units thick, in front of something of another brightness.

Sizes in units: main mascot about 92 x 78; person 50 tall, child about 38 (your own figure, with a larger head), cat or dog beside them 20 to 30 (draw a smaller one of your own; `beast()` is 40, for close-ups), a person far away 5 x 9; small character or vehicle 40 x 38; a house 30 to 50 wide when it matters, 7 to 9 far away. Several states, or day and night: equal panels on one sheet, 4 units apart.

## 4. Drawing kit

**With Node, don't copy the kit.** Write only your own drawing and run it with `code/run.js` from this skill's folder. It loads this kit, the style and the motion code, and all their names are there:

```
// my-picture.js
make('owl',w=>{const g=new Grid(192,108,T.sea[0]);/* your scene */g.limit();return g})

node <skill folder>/code/run.js my-picture.js style=cozy level=fine size=1080p,4k chosen=user
```

`chosen` says who settled kind, size, level and language, and nothing is drawn without it: `chosen=user` when the user named or answered them, `chosen=me` only in the cases of section 0 where you may decide. It writes `owl-1080p.png` and `owl-4k.png`; `w` holds the words of one language (`text.md`). `node code/run.js bundle style=neon > kit.js` gives the kit as one file for a web page. Read the code below for its functions and as a sample of the look. Without Node, use this code as it is, then the first code block of the style file, which changes its colors and light. `person()` and `beast()` are samples of the look: call them with options of your own, or copy one and change its shapes when your character has a build of its own, such as a robot, a bird or someone wide. For a tall hat or a load on the back, paste the figure on a bigger grid and add to it. Give every person other skin, hair and clothes, picked with `look()` or by hand. Draw other things the same way: parts, then `finish()`, then face and thin lines.

```js
const C=h=>{const n=parseInt(h.slice(1),16);return(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0};
// Colors: T holds tones [light, base, dark] under the same names in every style. These are the cozy ones; the code in a style file changes them. limit() never drops a color in T or KEEP
let INK,WHITE,CREAM,NAVY,LAMP,BLUSH;const T={},KEEP=[];
const style=o=>{const S={ink:c=>INK=c,white:c=>WHITE=c,cream0:c=>CREAM=c,night:c=>NAVY=c,lamp:c=>LAMP=c,blush:c=>BLUSH=c};for(const[k,v]of Object.entries(o)){const c=v.split(' ').map(C);S[k]?S[k](c[0]):T[k]=c}};
style({ink:'#1b2f3a',white:'#fffaf0',cream0:'#f3e6c4',night:'#142440',lamp:'#ffdc7a',blush:'#f08fb6',
  red:'#f26a4c #d8402a #9f2a20',yellow:'#ffdc7a #f2b632 #c4821a',blue:'#6f9be6 #3f6fc9 #28488c',green:'#7cc56f #4c9f4f #2e6b38',
  purple:'#b285dd #8a58bd #5b3787',pink:'#f08fb6 #d85c92 #983a68',orange:'#f8ae5c #e6862c #a65617',wood:'#b98654 #8f5f3a #5f3d28',
  gray:'#a9bcc0 #6c828a #33464f',cream:'#fffaf0 #f3e6c4 #cdb78c',snow:'#fffaf0 #e4f1f6 #bcd7e5',grass:'#a5d67f #74b45a #5a9a4a',
  sea:'#43b0b8 #2f9aa5 #23808c',sand:'#f6e8c3 #e6cf9c #c2a06a',
  skin1:'#ffdcb5 #f4be8e #cf8a62',skin2:'#e8b184 #c98a5c #97603c',skin3:'#a8724c #845235 #5c3724',
  black:'#5b6876 #3b4654 #28313c',brown:'#8a5a3c #5f3b28 #40271c',silver:'#fffaf0 #cfd8d8 #8fa3a8'});
// Last touch on a character, vehicle or subject, after its parts and before its face. A style may add light or texture here
let finish=g=>g.ink();
const mix=(a,b,t)=>{const m=s=>Math.round((a>>>s&255)*(1-t)+(b>>>s&255)*t);return(255<<24|m(16)<<16|m(8)<<8|m(0))>>>0};
// Detail level, set once before anything else: coarse, medium or fine. All sizes and positions are in units.
// One unit is half a cell at coarse, 1 cell at medium, 2 cells at fine, so one plan works at every level
let K=1;const detail=n=>{K={coarse:.5,medium:1,fine:2}[n]||1};
class Grid{
  constructor(w,h,fill=0){this.w=w;this.h=h;this.k=K;this.cw=Math.round(w*K);this.ch=Math.round(h*K);this.a=new Uint32Array(this.cw*this.ch).fill(fill)}
  // dot and at work in cells; everything below them works in units
  dot(X,Y,c){X=Math.floor(X);Y=Math.floor(Y);if(X>=0&&Y>=0&&X<this.cw&&Y<this.ch)this.a[Y*this.cw+X]=c}
  at(X,Y){return X>=0&&Y>=0&&X<this.cw&&Y<this.ch?this.a[Y*this.cw+X]:0}
  get(x,y){return this.at(Math.floor(x*K),Math.floor(y*K))}
  set(x,y,c){this.rect(x,y,1,1,c)}
  rect(x,y,w,h,c){for(let j=0;j<h*K;j++)for(let i=0;i<w*K;i++)this.dot(x*K+i,y*K+j,c)}
  oval(cx,cy,rx,ry,c){const s=(K-1)/2;cx=cx*K+s;cy=cy*K+s;rx=rx*K+s;ry=ry*K+s;for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/(rx+.35))**2+((y-cy)/(ry+.35))**2<=1)this.dot(x,y,c)}
  line(x0,y0,x1,y1,c,t=1){const n=Math.max(Math.abs(x1-x0)*K,Math.abs(y1-y0)*K,1),T=t*K,r=T/2;for(let i=0;i<=n;i++){const X=Math.round((x0+(x1-x0)*i/n)*K),Y=Math.round((y0+(y1-y0)*i/n)*K);for(let j=0;j<T;j++)for(let k=0;k<T;k++)if(T<6||K<2||(k+.5-r)**2+(j+.5-r)**2<=r*r+1)this.dot(X+k,Y+j,c)}}
  poly(P,c){P=P.map(p=>[p[0]*K,p[1]*K]);const Y=P.map(p=>p[1]);for(let y=Math.floor(Math.min(...Y));y<=Math.max(...Y);y++){const X=[],s=y+.5;P.forEach(([a,b],i)=>{const[d,e]=P[(i+1)%P.length];if((b<=s)!==(e<=s))X.push(a+(s-b)*(d-a)/(e-b))});X.sort((a,b)=>a-b);for(let i=0;i+1<X.length;i+=2)for(let x=Math.round(X[i]);x<Math.round(X[i+1]);x++)this.dot(x,y,c)}}
  // One part: fn(p,base) draws it in the base tone; it gets light top and left, dark bottom, and on a sprite a dark seam where it overlaps. Coarse has 2 tones, medium 3, fine 5
  part(tones,fn,seam=!this.a[0]){const[L,M,D]=tones,p=new Grid(this.w,this.h);fn(p,M);
    if(K>1&&seam){const s=p.a.slice(),q=(x,y)=>x>=0&&y>=0&&x<p.cw&&y<p.ch&&s[y*p.cw+x];for(let y=0;y<p.ch;y++)for(let x=0;x<p.cw;x++)if(q(x,y))for(const[i,j]of[[1,1],[1,-1],[-1,1],[-1,-1]])if([0,1,2,3,4].every(m=>q(x+m*i,y)&&!q(x+m*i,y-j)&&q(x,y+m*j)&&!q(x-i,y+m*j))){p.dot(x,y,0);p.dot(x+i,y,0);p.dot(x,y+j,0)}}
    const s=p.a.slice(),q=(x,y)=>x>=0&&y>=0&&x<p.cw&&y<p.ch?s[y*p.cw+x]:0,up=mix(L,M,.5),low=mix(M,D,.5),any=(x,y,n)=>{for(let i=1;i<=n;i++)if(!q(x,y+i))return 1};
    for(let y=0;y<p.ch;y++)for(let x=0;x<p.cw;x++){const c=q(x,y);
      if(c===M)p.dot(x,y,K<1?(!q(x,y+1)?D:M):K<2?(!q(x,y-1)?L:any(x,y,2)?D:!q(x-1,y)?L:M):!q(x,y-1)?L:any(x,y,3)?D:!q(x-1,y)?L:!q(x,y-2)||!q(x-2,y)?up:any(x,y,6)?low:M);
      else if(!c&&seam&&this.at(x,y)&&(q(x-1,y)||q(x+1,y)||q(x,y-1)||q(x,y+1)))this.dot(x,y,D)}
    this.put(p,0,0)}
  // Ink outline, 1 cell: after all parts, before the face. Leave 1 empty unit around the sprite
  ink(c=INK){const s=this.a.slice(),W=this.cw,H=this.ch,q=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&s[y*W+x];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!q(x,y)&&(q(x-1,y)||q(x+1,y)||q(x,y-1)||q(x,y+1)))this.dot(x,y,c)}
  // Paste a sprite of the same level. flip faces it left; tilt shifts whole columns, so pixels stay square
  put(g,x,y,flip=false,tilt=0){const X=Math.round(x*K),Y=Math.round(y*K),w=g.cw;for(let i=0;i<w;i++){const d=Math.round((i-w/2)*tilt);for(let j=0;j<g.ch;j++){const c=g.a[j*w+(flip?w-1-i:i)];if(c)this.dot(X+i,Y+j+d,c)}}}
  tint(x,y,c,t,w=1,h=1){for(let j=0;j<h*K;j++)for(let i=0;i<w*K;i++){const X=Math.floor(x*K+i),Y=Math.floor(y*K+j),o=this.at(X,Y);if(o)this.dot(X,Y,mix(o,c,t))}}
  shadow(x,y,w){this.tint(x,y,INK,.4,w);if(K>=1&&w>4)this.tint(x+2,y+1,INK,.2,w-4)}
  night(t=.5,to=NAVY){this.a=this.a.map(c=>c&&mix(c,to,t))}
  // Flat pool of light in two steps, on a floor or a wall, not over sky
  glow(cx,cy,rx,ry,t=.3,color=LAMP){cx*=K;cy*=K;for(const k of[1,.6]){const a=rx*k*K,b=ry*k*K;for(let y=Math.floor(cy-b);y<=cy+b;y++)for(let x=Math.floor(cx-a);x<=cx+a;x++)if(((x-cx)/a)**2+((y-cy)/b)**2<=1){const o=this.at(x,y);if(o)this.dot(x,y,mix(o,color,t/2))}}}
  // Last step: at most about n colors. Palette colors stay, rare mixes move to the nearest color
  limit(n=K<1?48:K<2?96:160){const m=new Map();for(const c of this.a)m.set(c,(m.get(c)||0)+1);const P=new Set([0,INK,WHITE,CREAM,LAMP,...Object.values(T).flat(),...KEEP]),K=[...m].sort((a,b)=>P.has(b[0])-P.has(a[0])||b[1]-a[1]).slice(0,n).map(e=>e[0]),d=(a,b)=>[0,8,16].reduce((s,i)=>s+((a>>>i&255)-(b>>>i&255))**2,0),z=new Map(K.map(c=>[c,c]));this.a=this.a.map(c=>{if(!z.has(c))z.set(c,K.filter(Boolean).reduce((b,k)=>d(c,k)<d(c,b)?k:b));return z.get(c)})}
  holes(){return this.a.filter(c=>!c).length}
}
// Eye for animals, vehicles, objects: mood = open | sleep | worry | tired; r = 3 small, 5 or 6 for a mascot; lid = body color
function eye(g,x,y,mood='open',lid=INK,r=3){
  if(K<1){mood==='sleep'?g.rect(x-1,y+1,3,1,INK):(g.rect(x-1,y-1,3,4,INK),mood==='open'&&g.set(x-1,y-1,WHITE),mood==='tired'&&g.rect(x-1,y-1,3,2,lid));return}
  if(mood==='sleep'){for(let i=-r;i<=r;i++)g.set(x+i,y+Math.round((1-(i/r)**2)*r/2.6),INK);return}
  g.oval(x,y,r,r,INK);g.oval(x,y,r-1,r-1,WHITE);
  if(mood==='worry'){const k=Math.round(r*.6);g.rect(x,y,k,k,INK);if(K>1)g.rect(x+.5,y+.5,.5,.5,WHITE);g.line(x-r,y-r-1,x+1,y-r-3,INK);return}
  if(K>1){if(r>3)g.oval(x+.5,y,r*.6,r*.66,T.yellow[2]);g.oval(x+.5,y,r*(r>3?.4:.46),r*(r>3?.5:.6),INK);g.rect(x-r*.3,y-r*.6,r*.4,r*.4,WHITE);g.rect(x+r*.4,y+r*.3,.5,.5,WHITE)}else if(r<4){g.rect(x,y-1,2,3,INK);g.set(x,y-1,WHITE)}else{g.oval(x+1,y,r/2.6,r/2,INK);g.rect(x-(r>4),y-r+2,r>4?2:1,r>4?2:1,WHITE)}
  if(mood==='tired'){for(let j=1-r;j<0;j++)for(let i=1-r;i<r;i++)if(i*i+j*j<(r-.6)**2)g.set(x+i,y+j,lid);g.rect(x-r+1,y,r*2-1,1,INK)}
}
// Eye for people: no ring, or it reads as glasses. x,y = top left; faces right
function humanEye(g,x,y,mood='open',skin=T.skin1){
  if(K<1){mood==='sleep'||mood==='happy'?g.rect(x,y+2,4,1,INK):g.rect(x+1,y+(mood==='tired'?2:0),2,mood==='tired'?2:4,INK);return}
  if(mood==='sleep'){g.set(x,y+2,INK);g.rect(x+1,y+3,2,1,INK);g.set(x+3,y+2,INK);return}
  if(mood==='happy'){g.set(x,y+3,INK);g.rect(x+1,y+2,2,1,INK);g.set(x+3,y+3,INK);return}
  g.rect(x,y,4,5,WHITE);if(K>1){g.rect(x,y,.5,.5,skin[1]);g.rect(x,y+4.5,.5,.5,skin[1]);g.rect(x+1.5,y+.5,2.5,4,T.brown[0]);g.rect(x+2,y+1,2,3.5,INK);g.rect(x+2,y+1,1,1,WHITE);g.rect(x+3.5,y+3.5,.5,.5,WHITE);g.rect(x,y-.5,4,.5,INK)}else{g.rect(x+2,y+1,2,4,INK);g.set(x+2,y+1,WHITE)}
  if(mood==='tired'){g.rect(x,y,4,2,skin[1]);g.rect(x,y+2,4,1,INK)}
  if(mood==='worry')g.line(x-1,y+1,x+3,y-1,INK);
}
// Person, on a 54 x 54 grid, 50 tall, faces right, feet at row 51, or 44 when sit (seat at row 39, a low stool). reach, far = where the near and far hand go, [x,y] or, to raise an arm, [x,y,elbow x,elbow y] such as [40,13,28,26]; hold(g) draws what the near hand holds
// stride = [near foot dx, lift, far foot dx, lift]: one step of a walk. look('any name') picks skin, hair and clothes for you: person({...look('Rosa'),apron:T.green})
function person({skin=T.skin1,hair=T.brown,style='short',hat,top=T.red,legs=T.blue,shoes=T.wood,apron,reach=[31,31],far,hold,sit=false,walk=false,stride=walk&&[-5,0,6,0],mood='open'}={}){
  const g=new Grid(54,54),dark=t=>[t[1],t[2],t[2]],F=sit?41:48,[a,u,b,v]=stride||[0,0,0,0],nx=sit?21:13+a,leg=(x,t,s,l)=>g.part(t,(p,m)=>sit?(p.rect(x,34,13,6,m),p.rect(x+8,37,5,5,m)):p.line(x,33,x+s,43-l,m,6)),foot=(x,l)=>g.part(shoes,(p,m)=>{p.rect(x,F-l,8,4,m);p.set(x+7,F-l,0)}),
    arm=(t,[X,Y,e=Math.round((14+X)/2)-1,f=Math.max(31,Y+1)])=>{g.part(t,(p,m)=>p.line(14,26,e,f,m,5));g.part(t,(p,m)=>p.line(e,f,X-4,Y,m,4),false);g.part(skin,(p,m)=>p.rect(X-1,Y-1,5,5,m))};
  if(far)arm(dark(top),far);
  leg(19,dark(legs),b,v);foot(sit?27:20+b,v);leg(13,legs,a,u);foot(nx,u);
  g.part(top,(p,m)=>p.poly([[13,23],[25,23],[27,28],[27,38],[11,38],[11,28]],m));
  if(apron)g.part(apron,(p,m)=>{p.rect(19,25,8,5,m);p.rect(15,30,12,sit?8:13,m)});
  if(style==='long')g.part(hair,(p,m)=>p.rect(8,10,9,20,m));
  if(style==='curly')g.part(hair,(p,m)=>{p.oval(12,8,6,6,m);p.oval(20,5,6,4,m);p.oval(10,15,4,5,m)});
  if(style==='bun')g.part(hair,(p,m)=>p.oval(8,8,4,4,m));
  g.part(skin,(p,m)=>{p.rect(17,20,5,4,m);p.oval(19,13,8,8,m);p.rect(27,14,2,2,m)});
  g.part(hair,(p,m)=>{p.poly([[9,17],[9,8],[13,3],[23,2],[28,6],[28,9],[20,9],[17,12],[15,18],[11,19]],m)},false);
  if(hat)g.part(hat,(p,m)=>{p.poly([[10,7],[12,2],[17,0],[23,1],[27,7]],m);p.rect(9,6,22,2,m)});
  g.part(skin,(p,m)=>p.rect(15,13,2,4,m));
  if(hold)hold(g);arm(top,reach);
  if(K>1){const[X,Y]=reach,S=skin[2],n=(t,L)=>L.forEach(([a,b,c,d])=>g.line(a,b,c,d,t,.5)); // fine: strands, ear, folds, cuff, fingers, laces
    if(!hat)n(hair[0],[[12,6,17,4],[13,9,18,6],[21,4,26,6]]);n(hair[2],[[11,10,11,16],[13,12,13,17]]);n(S,[[15.5,14,15.5,16],[X+1,Y+1,X+4,Y+1],[X+1,Y+2.5,X+4,Y+2.5]]);
    n(top[2],[[14,30,17,33],[20,35,25,36],[X-3,Y,X-3,Y+3.5]]);n(top[0],[[17,23.5,24,23.5]]);if(!sit&&!stride)n(legs[2],[[15,37,17,38],[14,43,17,42]]);n(shoes[0],[[nx+3,F-u+1,nx+5,F-u+.5]]);n(shoes[2],[[nx,F-u+3,nx+8,F-u+3]])}
  finish(g);humanEye(g,22,10,mood,skin);if(K<1){BLUSH&&g.set(19,16,BLUSH);return g}
  BLUSH&&g.rect(19,16,3,2,BLUSH);g.rect(24,18,2,1,T.red[2]);if(mood==='open'||mood==='happy')g.set(26,17,T.red[2]);
  return g}
// Four-legged animal, 56 x 44, faces right, feet at row 41. pose = stand | sit | lie; cat gives a short face, pink nose and whiskers; stride = [dx, lift] for near back, near front, far back, far front leg; wag moves the tail tip
function beast({coat=T.orange,belly=T.cream,ears='up',tail='up',pose='stand',cat=false,snout=cat?2:4,stride,wag=0,mood='open'}={}){
  const g=new Grid(56,44),far=[coat[1],coat[2],coat[2]],y=pose==='lie'?14:0,S=stride||[],leg=(t,x,[d,l]=[0,0])=>g.part(t,(p,m)=>{d||l?p.line(x,28,x+d,36-l,m,5):p.rect(x,28,5,13,m);p.rect(x+d,38-l,7,3,m)});
  g.part(coat,(p,m)=>pose==='lie'?(p.line(9,36,24,37,m,4)):tail==='up'?(p.line(9,pose==='sit'?36:25,4,17,m,4),p.line(4,17,6+wag,8,m,4)):tail==='bushy'?p.oval(pose==='sit'?9:6,pose==='sit'?32:19,5,8,m):p.line(pose==='sit'?13:9,pose==='sit'?36:25,2,(pose==='sit'?37:30)-Math.abs(wag),m,4));
  if(pose==='stand'){leg(far,15,S[2]);leg(far,33,S[3]);g.part(coat,(p,m)=>{p.oval(22,25,14,8,m);p.oval(33,23,7,8,m)});leg(coat,10,S[0]);leg(coat,28,S[1])}
  if(pose==='sit'){leg(far,38);g.part(coat,(p,m)=>p.poly([[30,16],[43,18],[43,41],[15,41],[14,34],[20,26]],m));g.part(coat,(p,m)=>{p.oval(21,34,8,6,m);p.rect(18,38,14,3,m)});leg(coat,33)}
  if(pose==='lie'){g.part(coat,(p,m)=>{p.oval(23,32,16,8,m);p.rect(9,36,30,5,m)});g.part(coat,(p,m)=>p.rect(34,38,14,3,m))}
  else g.part(belly,(p,m)=>p.oval(36,26,3,5,m),false);
  g.part(far,(p,m)=>ears==='up'?p.poly([[43,9+y],[45,1+y],[49,8+y]],m):p.oval(46,11+y,3,6,m));
  g.part(coat,(p,m)=>p.oval(40,14+y,10,9,m));
  g.part(belly,(p,m)=>p.oval(47,18+y,snout,cat?3:4,m),false);
  g.part(coat,(p,m)=>ears==='up'?p.poly([[31,10+y],[32,1+y],[40,6+y]],m):p.oval(33,13+y,3,7,m));
  if(K>1){const n=(t,L)=>L.forEach(([a,b,c,d])=>g.line(a,b,c,d,t,.5)),f=pose==='stand'?[10,28]:pose==='sit'?[33]:[41]; // fine: inner ear, fur, toes
    if(ears==='up')g.poly([[33,8+y],[33.5,4+y],[37.5,6.5+y]],T.pink[1]);n(coat[2],[[33,17+y,35,18+y],[33,20+y,35.5,20.5+y],[38,7+y,38,9+y],[40.5,6.5+y,40.5,9+y]]);n(coat[0],pose==='lie'?[[14,29,18,28],[20,30,24,29]]:pose==='sit'?[[17,32,20,31],[27,25,29,23]]:[[18,24,22,23],[24,26,28,25]]);
    if(pose!=='lie')n(belly[2],[[35,28,36,30],[37,28,37,30]]);f.forEach((x,i)=>{const[d,l]=S[i]||[0,0];n(coat[2],[[x+d+3,39-l,x+d+3,40.5-l],[x+d+5,39-l,x+d+5,40.5-l]])})}
  finish(g);eye(g,43,13+y,mood,coat[1]);if(K<1){g.rect(cat?48:46+snout,15+y,2,2,cat?T.pink[1]:INK);BLUSH&&g.set(37,18+y,BLUSH);return g}
  g.rect(47,20+y,3,1,INK);BLUSH&&g.rect(37,18+y,3,2,BLUSH);
  if(cat){g.rect(48,16+y,2,1,T.pink[1]);g.line(49,18+y,54,17+y,INK);g.line(49,20+y,54,21+y,INK)}else g.rect(47+snout-1,15+y,3,2,INK);
  return g}
// Whole-cell rounding for offsets
const snap=v=>Math.round(v*K)/K;
// Everything above row y (units) moves down d units, or up when d is negative; the feet stay. Cut at a row where the sides run straight, not at a hem or a hand. Breathing, a step's bounce, a landing
function squash(g,y,d){const o=new Grid(g.w,g.h),c=Math.round(d*K)||(d&&Math.sign(d)),Y=Math.round(y*K);for(let j=0;j<g.ch;j++){const s=j>=Y?j:Math.min(Y-1,j-c);if(s>=0)o.a.set(g.a.subarray(s*g.cw,(s+1)*g.cw),j*g.cw)}return o}
const dice=s=>{let a=2166136261;for(const c of s)a=Math.imul(a^c.charCodeAt(0),16777619);return()=>{a=Math.imul(a^a>>>15,2246822507);a=Math.imul(a^a>>>13,3266489909);a^=a>>>16;return(a>>>0)/4294967296}};
const look=s=>{const r=dice(s),p=a=>a[r()*a.length|0];return{skin:T['skin'+p([1,2,3])],hair:T[p(['black','brown','orange','silver'])],style:p(['short','long','bun','curly']),top:T[p(['red','yellow','blue','green','purple','pink','orange','cream'])],legs:T[p(['blue','gray','brown','green','purple'])]}};
```

## 5. Showing and saving

When a scene runs behind text or fills several zones of an app or a site, read `app.md` in this folder.

```js
// Browser: put the grid on a canvas; scale is a whole number of px per cell
function show(cv,g,scale=2){cv.width=g.cw;cv.height=g.ch;cv.style.cssText+=`;width:${g.cw*scale}px;height:${g.ch*scale}px;image-rendering:pixelated`;cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(g.a.buffer),g.cw,g.ch),0,0)}
// Node: save a PNG; width in pixels, for example 1920
function save(g,file,width=g.cw){const k=width/g.cw;if(k%1||k<1)throw Error('Width must be a multiple of '+g.cw);const z=require('zlib'),w=g.cw*k,h=g.ch*k,b=Buffer.alloc((w*4+1)*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)b.writeUInt32LE(g.a[(y/k|0)*g.cw+(x/k|0)],y*(w*4+1)+1+x*4);
  const q=(t,d)=>{const o=Buffer.alloc(d.length+12);o.writeUInt32BE(d.length);o.write(t,4);d.copy(o,8);let c=~0;for(const v of o.subarray(4,-4)){c^=v;for(let i=0;i<8;i++)c=c>>>1^(c&1&&0xedb88320)}o.writeUInt32BE(~c>>>0,o.length-4);return o},i=Buffer.from([0,0,0,0,0,0,0,0,8,6,0,0,0]);i.writeUInt32BE(w);i.writeUInt32BE(h,4);
  require('fs').writeFileSync(file,Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),q('IHDR',i),q('IDAT',z.deflateSync(b)),q('IEND',Buffer.alloc(0))]))}
// Node: width in pixels for a named size, by the short side: 720p, 1080p, 1440p, 4k or a number. A new size needs only this, not a new drawing
const SIZES={'720p':720,'1080p':1080,'1440p':1440,'4k':2160};
function px(g,size='1080p'){const s=Math.min(g.cw,g.ch),n=SIZES[size]||+size,k=n/s;if(!(k>=1)||k%1)throw Error(`${size} does not fit ${g.cw} x ${g.ch} cells. These do: `+Object.keys(SIZES).filter(z=>SIZES[z]%s===0&&SIZES[z]>=s).join(', '));return g.cw*k}
```

## 6. Before showing it

1. Besides the question in section 0, which always comes first, ask nothing, unless where it will be used or who the character is decides the design; then put it into the same message. Choose the rest, the style included, and say what you chose.
2. Export a PNG and look at it at real size and enlarged. `holes()` must be 0 for a scene. If you cannot look, check the coordinates part by part.
3. Ask of the picture: Is it recognizable at once? Does anything float, or read as something else? Does the eye cover the nose, or look like glasses? Is a part of the frame empty? Are neighbors different? Do your own objects carry as much detail as the characters? Does it follow the style file, or is it another style in new colors?
4. For an app, show a moving preview and wait for approval before you put it in.
