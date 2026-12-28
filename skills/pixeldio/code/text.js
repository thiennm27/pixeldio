// Pixel letters for Latin scripts (Chinese and others: code/letters), words in several languages, boxes that fit their text. Runs after the drawing kit (see run.js).
// Letters are drawn in cells of their own: 1 unit a dot at medium and fine (smoothed at fine), 2 units at coarse, so they stay readable.
const LETTER={},letters=(s,top)=>{for(const l of s.trim().split('\n')){const[k,v]=[l[0],l.slice(2).trim()];LETTER[k]={rows:v.split('/').flatMap(r=>{const m=r.match(/^(.*)x(\d)$/);return m?Array(+m[2]).fill(m[1]):[r]}),top}}};
letters(`a .###./....#/.####/#...#/#..##/.##.#
c .###./#...#/#..../#..../#...#/.###.
e .###./#...#/#####/#..../#...#/.###.
g .##.#/#..##/#...#/#..##/.##.#/....#/#...#/.###.
ı #x6
m ######./#..#..#x5
n #.##./##..#/#...#x4
o .###./#...#x4/.###.
p #.##./##..#/#...#x2/##..#/#.##./#....x2
q .##.#/#..##/#...#x2/#..##/.##.#/....#x2
r #.##/##../#...x4
s .####/#..../.###./....#/....#/####.
u #...#x4/#..##/.##.#
v #...#x3/.#.#.x2/..#..
w #..#..#x5/.##.##.
x #...#/.#.#./..#..x2/.#.#./#...#
y #...#x3/#..##/.##.#/....#/#...#/.###.
z #####/...#./..#../.#.../#..../#####
, ./././././#/#/#
. ./././././#
- ..../..../####
: ./#/./././#`,2);

letters(`b #....x2/#.##./##..#/#...#x2/##..#/#.##.
d ....#x2/.##.#/#..##/#...#x2/#..##/.##.#
đ ....#/..####/.##.#/#..##/#...#x2/#..##/.##.#
f ..##/.#../####/.#..x5
h #....x2/#.##./##..#/#...#x4
i #/./#x6
j ..#/.../..#x6/#.#/.#.
k #...x2/#..#/#.#./##..x2/#.#./#..#
l #.x7/.#
t .#..x2/####/.#..x4/..##
A .###./#...#x3/#####/#...#x3
B ####./#...#x2/####./#...#x3/####.
C .###./#...#/#....x4/#...#/.###.
D ####./#...#x6/####.
Đ .####./.#...#x2/###..#/.#...#x3/.####.
E #####/#....x2/####./#....x3/#####
F #####/#....x2/####./#....x4
G .###./#...#/#....x2/#.###/#...#x2/.###.
H #...#x3/#####/#...#x4
I ###/.#.x6/###
K #...#/#..#./#.#../##...x2/#.#../#..#./#...#
L #....x7/#####
M #.....#/##...##/#.#.#.#/#..#..#/#.....#x4
N #...#/##..#x2/#.#.#x2/#..##x2/#...#
O .###./#...#x6/.###.
P ####./#...#x3/####./#....x3
Q .###./#...#x4/#.#.#/#..#./.##.#
R ####./#...#x3/####./#.#../#..#./#...#
S .####/#....x2/.###./....#x3/####.
T #####/..#..x7
U #...#x7/.###.
V #...#x5/.#.#.x2/..#..
W #.....#x3/#..#..#x3/##...##/#.....#
X #...#x2/.#.#./..#..x2/.#.#./#...#x2
Y #...#x2/.#.#.x2/..#..x4
Z #####/....#/...#./..#..x2/.#.../#..../#####
0 .###./#...#x6/.###.
1 .#./##./.#.x5/###
2 .###./#...#/....#/...#./..#../.#.../#..../#####
3 .###./#...#/....#/..##./....#x2/#...#/.###.
4 ...#./..##./.#.#./#..#./#####/...#.x3
5 #####/#..../####./....#x3/#...#/.###.
6 .###./#..../#..../####./#...#x3/.###.
7 #####/....#/...#.x2/..#..x4
8 .###./#...#x2/.###./#...#x3/.###.
9 .###./#...#x3/.####/....#x2/.###.
? .###./#...#/....#/...#./..#../..#../...../..#..
! #x6/./#`,0);
letters(`' #x3
" #.#x3
“ .#..#/#..#./#..#.
” .#..#/.#..#/#..#.
‘ .#/#./#.
’ #/#/#
« ././..#.#/.#.#./#.#../.#.#./..#.#
» ././#.#../.#.#./..#.#/.#.#./#.#..
( .#/#.x6/.#
) #./.#x6/#.
[ ##/#.x6/##
] ##/.#x6/##
/ ....#/....#/...#./..#../..#../.#.../#..../#....
& .##../#..#./#..#./.##../##.#./#..#./#..#./.##.#
% ##..#/##..#/...#./..#../..#../.#.../#..##/#..##
@ .####./#....#/#.##.#/#.##.#/#.##.#/#.###./#...../.####.
# .#.#./.#.#./#####/.#.#./.#.#./#####/.#.#./.#.#.
$ ..#../.####/#.#../.###./..#.#/####./..#../.....
€ ..###/.#.../####./.#.../####./.#.../.#.../..###
£ ..##./.#..#/.#.../###../.#.../.#.../.#.../#####
¥ #...#/#...#/.#.#./#####/..#../#####/..#../..#..
° .#./#.#/.#.
¿ ..#../...../..#../.#.../#..../#...#/#...#/.###.
¡ #/./#x6
ß .##../#..#./#..#./#.#../#..#./#...#/#...#/#.##.
Ł .#..../.#..../.#.#../.##.../##..../.#..../.#..../.#####
ł .#./.#./.#./.##/##./.#./.#./.##
Ø ......#/.####../#....#./#...##./#..#.#./#.#..#./#....#./#.####.
Æ .######/#..#.../#..#.../####.../#..####/#..#.../#..#.../#..####
Œ .######/#..#.../#..#.../#..###./#..#.../#..#.../#..#.../.######
Þ #..../####./#...#/#...#/#...#/####./#..../#....
þ #..../#..../#.##./##..#/#...#/##..#/#.##./#....
ð ..#.#/...#./..#.#/.####/#...#/#...#/#...#/.###.`,0);
letters(`ø .####.#/#....#./#..#.#./#.#..#./#....#./#.####.
æ ##.##../..#..#./.######/#..#.../#..#..#/.##.##.
œ .##.##./#..#..#/#..####/#..#.../#..#..#/.##.##.
; ./#/././././#/#
+ ./..#../..#../#####/..#../..#..
= ././####/./####
* #.#.#/.###./#####/.###./#.#.#
– ..../..../####
— ....../....../######
… ...../...../...../...../...../#.#.#
· ./././#
_ ....../....../....../....../....../....../######
< ...#/..#./.#../#.../.#../..#./...#
> #.../.#../..#./...#/..#./.#../#...`,2);
LETTER['Ð']=LETTER['Đ'];
// Marks above: rows from top to bottom, 6 dots wide, centered. Marks below hang under the letter
const MARK={'\u0302':['..##..','.#..#.'],'\u0306':['.#..#.','..##..'],'\u030c':['.#..#.','..##..'],'\u0301':['...##','..##.'],'\u0300':['.##..','..##.'],'\u0309':['..##.','....#','..##.'],'\u0303':['.##..#','#..##.'],'\u0308':['.#..#.','.#..#.'],'\u030a':['..##..','.#..#.','..##..'],'\u030b':['..#.##','.#.#..'],'\u0307':['..##..','..##..'],'\u0304':['.####.']},
  UNDER={'\u0323':[[0,1],[1,1],[0,2],[1,2]],'\u0327':[[1,0],[1,1],[2,1],[1,2],[0,2]],'\u0326':[[1,1],[1,2],[0,2]],'\u0328':[[2,0],[1,1],[2,2],[3,2]]},NOLETTER=new Set(),MISFIT=new Set();
// Letters of other scripts come from code/letters through run.js: MORE(letter) = {rows,top,thin,w}. In a web page there are none
const CJK=c=>/[\u3000-\u312f\u3400-\u9fff\uff00-\uffef]/.test(c);
const glyphs=new Map(),glyph=ch=>{let r=glyphs.get(ch);if(r)return r;const ext=!LETTER[ch]&&typeof MORE==='function'&&MORE(ch);if(ext){const px=new Set();ext.rows.forEach((l,j)=>[...l].forEach((c,i)=>{if(c==='#'){px.add(i+','+(j+ext.top));if(!ext.thin)px.add(i+1+','+(j+ext.top))}}));r={px:[...px].map(s=>s.split(',').map(Number)),w:ext.w||Math.max(...ext.rows.map(l=>l.length))+(ext.thin?0:1)};glyphs.set(ch,r);return r}
  const d=ch.normalize('NFD');let base=d[0],m=[...d.slice(1)];const horn=m.includes('\u031b');for(const k of m)if(k!=='\u031b'&&!MARK[k]&&!UNDER[k])NOLETTER.add(ch);
  if((base==='i'||base==='j')&&m.some(k=>MARK[k]))base=base==='i'?'ı':'j';const q=LETTER[base]||(NOLETTER.add(ch),LETTER['?']),w=Math.max(...q.rows.map(r=>r.length)),px=new Set(),add=(x,y)=>px.add(x+','+y);
  q.rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#'&&!(base==='j'&&j===0&&m.length)){add(i,j+q.top);add(i+1,j+q.top)}}));
  const o=Math.round((w-5)/2);let y=q.top-3;const up=m.filter(k=>MARK[k]).sort((a,b)=>('\u0302\u0306'.includes(b))-('\u0302\u0306'.includes(a)));
  for(const k of up){const M=MARK[k];M.forEach((r,j)=>[...r].forEach((c,i)=>c==='#'&&add(i+o,y+j-(M.length-2))));y-=3}
  for(const k of m)if(UNDER[k])for(const[a,b]of UNDER[k])add((w+1>>1)-1+a,8+b);
  if(horn){add(w+1,q.top-1);add(w+1,q.top);add(w,q.top)}
  r={px:[...px].map(s=>s.split(',').map(Number)),w:w+1+(horn?1:0)};glyphs.set(ch,r);return r};
const dots=s=>[...s].reduce((n,c)=>n+(c===' '?4:glyph(c).w+1),0)-1,DOT=()=>K<1?2:1;   // DOT: units per dot
// Width in units. A line is LINE()*size units high
const textWidth=(s,size=1)=>dots(s)*DOT()*size,LINE=()=>13*DOT();
// Double a picture of dots and round its corners
const smooth=(a,w,h)=>{const o=new Uint8Array(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,P=a[i],A=y?a[i-w]:0,D=y<h-1?a[i+w]:0,L=x?a[i-1]:0,R=x<w-1?a[i+1]:0,q=y*4*w+x*2;let e=[P,P,P,P];if(A!==D&&L!==R)e=[L===A?A:P,A===R?R:P,D===L?L:P,R===D?D:P];o[q]=e[0];o[q+1]=e[1];o[q+2*w]=e[2];o[q+2*w+1]=e[3]}return o};
// One line as a mask in cells: {a,w,h}, with 6 dots of room above the capitals for marks and a border of 1
const masks=new Map(),mask=(s,size)=>{const key=K+'|'+size+'|'+s;let r=masks.get(key);if(r)return r;let w=dots(s)+4,h=20,a=new Uint8Array(w*h),X=2,z=DOT()*K*size;for(const c of s){if(c===' '){X+=4;continue}const q=glyph(c);for(const[x,y]of q.px)a[(y+7)*w+X+x]=1;X+=q.w+1}
  while(z%2===0&&z>1){a=smooth(a,w,h);w*=2;h*=2;z/=2}if(z>1){const b=new Uint8Array(w*h*z*z);for(let y=0;y<h*z;y++)for(let x=0;x<w*z;x++)b[y*w*z+x]=a[(y/z|0)*w+(x/z|0)];a=b;w*=z;h*=z}
  r={a,w,h};masks.set(key,r);return r};
// Write one line. x,y = top left of a capital, in units. line = color of an outline, for words straight on a scene. Returns the width
function text(g,x,y,s,color=INK,{line=0,size=1,align='left'}={}){const m=mask(s,size),W=textWidth(s,size),u=DOT()*size*K;if(align!=='left')x-=align==='center'?W/2:W;if(x<0||x+W>g.w)MISFIT.add(`"${s}" is ${Math.ceil(W)} units wide and leaves the picture (${g.w})`);
  const X=Math.round(x*K-2*u),Y=Math.round(y*K-7*u),on=(i,j)=>i>=0&&j>=0&&i<m.w&&j<m.h&&m.a[j*m.w+i];for(let j=0;j<m.h;j++)for(let i=0;i<m.w;i++){if(on(i,j))g.dot(X+i,Y+j,color);else if(line&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)))g.dot(X+i,Y+j,line)}return W}
// Break a text into lines no wider than max units
// Chinese has no spaces: a line may end after any letter, but no line starts with closing punctuation or ends with an opening bracket
const wrapText=(s,max,size=1)=>{const L=[];for(const part of String(s).split('\n')){const W=[];for(const w of part.split(' ')){let gap=1,cur='';const put=()=>{if(cur)W.push([gap?' ':'',cur]);if(cur)gap=0;cur=''};for(const c of w){const close=/[、。，．！？；：）」』】》〉”’…]/.test(c),before=[...cur].pop();if(cur&&!close&&!/[（「『【《〈“‘]/.test(before)&&(CJK(c)||CJK(before)))put();cur+=c}put()}
  let l='';for(const[gap,w]of W){const n=l?l+gap+w:w;if(!l||textWidth(n,size)<=max)l=n;else{L.push(l);l=w}}L.push(l)}return L};
// Words inside a box that takes its size from them. at = which point of the box x,y is: left, center or right of its top. The box moves back inside the picture if it would leave it
// max = widest line in units; h = room there is, in units, to be told when the text needs more; tail = [x,y], a speech tail to that point; tones = colors of a button, otherwise a plain box
function label(g,x,y,s,{max=g.w-24,h=Infinity,at='left',align='left',pad=6,fill=WHITE,color=INK,edge=INK,tail,tones,size=1}={}){const D=DOT();pad*=D;const L=wrapText(s,max,size),tw=Math.max(...L.map(l=>textWidth(l,size))),w=Math.ceil(tw+pad*2),H=Math.ceil((L.length*13-5)*D*size+pad*2+(tones?D:0)),u=K<1?2:1;
  if(tw>max)MISFIT.add(`"${s}" has a word wider than ${max} units`);if(H>h)MISFIT.add(`"${s}" needs ${H} units of height, there are ${h}`);if(at!=='left')x-=at==='center'?w/2:w;x=snap(Math.max(2,Math.min(g.w-w-2,x)));y=snap(y);if(w+4>g.w||y+H>g.h)MISFIT.add(`the box "${s}" leaves the picture`);
  g.tint(x+u,y+H,INK,.35,w-2*u,u);if(tones){fill=tones[1]}g.rect(x+u,y,w-2*u,H,edge);g.rect(x,y+u,w,H-2*u,edge);
  if(tail){const c=Math.max(x+6*u,Math.min(x+w-6*u,tail[0]+(tail[0]<x+w/2?8:-8)));g.poly([[c-5*u,y+H-u],[c+5*u,y+H-u],tail],edge);g.rect(x+u,y+u,w-2*u,H-2*u,fill);g.poly([[c-3.5*u,y+H-u-1],[c+3.5*u,y+H-u-1],[tail[0]+(c-tail[0])*.18,tail[1]+(y+H-tail[1])*.18]],fill)}else g.rect(x+u,y+u,w-2*u,H-2*u,fill);
  if(tones){g.rect(x+u,y+H-3*u,w-2*u,2*u,tones[2]);g.rect(x+u,y+u,w-2*u,K>1?.5:u,tones[0])}
  L.forEach((l,i)=>text(g,x+(align==='left'?pad:align==='center'?w/2:w-pad),y+pad+i*13*D*size,l,color,{size,align}));return{x,y,w,h:H,lines:L.length}}
// Big lettering for a name or a heading, light on top and dark below. size = units per dot, 2 to 5; it shrinks by whole steps until it fits max
function title(g,cx,y,s,{size=3,tones=T.red,rim=WHITE,max=g.w-16}={}){while(size>1&&textWidth(s,size)>max)size--;if(textWidth(s,size)>max)MISFIT.add(`the title "${s}" is wider than ${max} units`);const m=mask(s,size),u=DOT()*size*K,X=Math.round(cx*K-textWidth(s,size)*K/2-2*u),Y=Math.round(y*K-7*u),d=Math.max(1,Math.round(u*.7)),e=Math.max(1,Math.round(K)),on=(i,j)=>i>=0&&j>=0&&i<m.w&&j<m.h&&m.a[j*m.w+i],near=(i,j,r)=>{for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(on(i+a,j+b))return 1},dark=(i,j)=>{for(let k=0;k<=d;k++)if(near(i,j-k,e))return 1};
  for(let j=-e*2;j<m.h+d+e*2;j++)for(let i=-e*2;i<m.w+e*2;i++){let c=0;if(on(i,j))c=!on(i,j-e)?tones[0]:!on(i,j+e)?tones[2]:tones[1];else if(dark(i,j))c=INK;else if(rim&&(dark(i-1,j)||dark(i+1,j)||dark(i,j-1)||dark(i,j+1)))c=rim;if(c)g.dot(X+i,Y+j,c)}return size}
// What does not fit and which letters are missing. run.js prints it after every run
const textReport=()=>[...MISFIT,...(NOLETTER.size?['No letter shape for: '+[...NOLETTER].join(' ')+'. Included: Latin scripts and Chinese. code/letters/README.md says how to add more.']:[])];
// Surface detail for a painted background at fine: wood grain, tufts of grass, leaves, ripples, stone. It goes by the colors in T, so call it on scenery before characters and words are added. i = frame, moves the ripples
function texture(g,i=0){if(K<2)return g;const R=(x,y,s)=>{let a=Math.imul(x*374761393+y*668265263+s*974634431|0,1274126177);a^=a>>>13;a=Math.imul(a,1103515245);return((a>>>9)&4095)/4096},lt=(c,t)=>mix(c,WHITE,t),dk=(c,t)=>mix(c,INK,t),M=new Map(),on=(n,f)=>(T[n]||[]).forEach(c=>M.set(c,f)),TUFT={'0,0':1,'1,1':1,'2,0':1,'3,1':1,'1,2':2,'2,2':2,'0,1':2};
  on('wood',(x,y,c)=>{const n=R(x>>4,y,3);return n<.3&&R(x>>2,y,4)<.75?dk(c,.16):n>.9?lt(c,.12):c});on('green',(x,y,c)=>{const n=R(x>>1,y,7);return n<.12?lt(c,.24):n>.88?dk(c,.16):c});
  on('grass',(x,y,c)=>{const a=Math.floor(x/9),b=Math.floor(y/7),h=R(a,b,5);if(h>.42)return c;const v=TUFT[(x-a*9-(h*331|0)%5)+','+(y-b*7-(h*177|0)%4)];return v===1?lt(c,.3):v?dk(c,.16):c});
  on('sea',(x,y,c)=>{const n=R((x+(i>>1)*((y&3)-1.5)*.5)>>3,y,15);return n<.045?lt(c,.4):n>.95?dk(c,.12):c});on('sand',(x,y,c)=>{const n=R(x,y,14);return n<.04?dk(c,.12):n>.97?lt(c,.5):c});on('gray',(x,y,c)=>{const n=R(x,y,11);return n<.06?dk(c,.14):n>.95?lt(c,.3):c});
  for(let y=0,k=0;y<g.ch;y++)for(let x=0;x<g.cw;x++,k++){const f=M.get(g.a[k]);if(f)g.a[k]=f(x,y,g.a[k])}return g}
