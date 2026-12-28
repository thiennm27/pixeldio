# Cozy, the default style

Cute pixel art that recalls 16-bit era games: a warm clear palette, a dark navy outline, and everyday scenes full of small, gently moving details. The kit's own colors are the cozy ones, so there is no code to add before the sample scene.

- **Mood:** friendly and calm. Far things are paler and closer to the sky or water color. Never draw a frightening accident.
- **Outline** `#1b2f3a`, never pure black. `finish()` is the plain ink outline.
- **Eyes:** big and round with an ink ring for animals; at coarse a small block without a ring.
- **Shading** is flat, with hard edges. No dithering, except where a scene fades toward text.
- **Meeting zones** in an app: for example a seawall with palms and someone fishing between road and sea.

## Night and light

- Fill the picture with the night sky `#13233f`, not with a darkened day sky; dawn and dusk add three or four flat, uneven bands of color at the horizon. Paint the scenery by day on a second grid that starts empty, call `night()` on it, put it over the sky, and then add lit windows, lamps and signs in `LAMP`, a `glow()` on the ground under each light, and last the characters in full color. Stalls and props that stand in lamplight go on a second grid with `night(.2)`. For snow use `night(.5, C('#1c3a78'))`, or it turns muddy gray.
- Light is flat: one or two hard-edged steps. No dithered or scattered specks. A reflection on wet ground is a few short bars under its light, not a copy of the wall.
- Dark hair and outlines sink into a dark sky: place a lit window, a wall or a glow behind them.
- A lit room keeps its day colors at night. Only the view through the window goes dark.

## States

Each state differs in at least two signs, not only in color. Never draw a frightening accident.

| State | People and animals | Apps and vehicles |
|---|---|---|
| Resting, off | lying or sitting, never standing, `sleep` eye, a floating Z | parked, `sleep` eye, a floating Z |
| Active, running | walking or working, tool in hand | `open` eye, green flag, wind lines |
| Tired, overloaded | `tired` eye, bent back, sweat drop | `tired` eye, tall stack of crates |
| Trouble, failed | `worry` eye, ears down, hands up | `worry` eye, white flag with "!", gray smoke |

People and animals show a state with pose, ears, tail and hands. Flags and smoke belong to apps and vehicles. A Z or a sweat drop is at least 4 units tall and sits on a plain area.

## Sample scene

The order is always the same: fill, far, middle, near, night, lights, characters, colors.

```js
// Sample scene: a lakeside camp, day or night, 192 x 108 units
function camp(dark=false){
  const W=192,H=108,g=new Grid(W,H,C(dark?'#13233f':'#bfe8ef')),r=dice('camp');       // 1 fill everything first
  if(dark){const q=dice('stars');for(let i=0;i<40;i++)g.set(q()*W,q()*44,CREAM);g.oval(160,14,8,8,CREAM);g.oval(156,12,7,7,C('#13233f'))}
  const s=new Grid(W,H);                                                              // 2 scenery on its own grid
  if(!dark)for(const[x,y]of[[34,14],[120,9],[156,17]]){s.oval(x,y,12,3,WHITE);s.oval(x-3,y-3,6,4,WHITE)}
  for(const[x,h]of[[20,30],[74,42],[128,26],[184,32]]){s.poly([[x-46,56],[x,56-h],[x+46,56]],C('#a9d3dd'));s.poly([[x-10,56-h*.78],[x,56-h],[x+10,56-h*.78]],WHITE)} // far: pale
  s.rect(0,52,W,22,T.sea[0]);s.rect(0,62,W,12,T.sea[1]);for(let i=0;i<26;i++)s.rect(r()*W,54+r()*18,3+r()*5,1,C('#dff7f2'));      // middle
  s.rect(0,72,W,36,T.grass[1]);s.rect(0,72,W,2,T.grass[0]);s.rect(0,96,W,12,T.grass[2]);                                         // near
  for(let i=0;i<50;i++){const x=r()*W,y=76+r()*30;if(K>1)for(const d of[-1,0,1])s.line(x,y+2,x+d,y+Math.abs(d)*.5,T.grass[0],.5);else s.rect(x,y,2,1,T.grass[0])}
  let x=4;while(x<W){const h=22+r()*14,y=78+r()*4;s.shadow(x-3,y,8);s.rect(x,y-4,2,4,T.wood[2]);for(let k=0;k<3;k++)s.part(T.green,(p,m)=>p.poly([[x-8+k*2,y-3-k*h/4],[x+1,y-h*.45-k*h/4],[x+10-k*2,y-3-k*h/4]],m));x+=x>50&&x<130?70:13+r()*16}
  if(dark)s.night();g.put(s,0,0);                                                     // 3 night goes over scenery only
  g.shadow(80,92,52);g.part(T.red,(p,m)=>p.poly([[82,92],[106,54],[130,92]],m));g.poly([[98,92],[106,66],[114,92]],dark?LAMP:T.wood[2]);
  if(K>1){for(const d of[-1,1]){g.line(106+d*3,60,106+d*17,91,T.red[2],.5);g.line(106+d*24,91,106+d*29,95,CREAM,.5)}g.rect(106,50,1,5,T.wood[2])} // fine: seams, ropes, pole
  if(dark){g.glow(68,91,26,8);g.glow(106,94,24,7)}g.rect(64,88,8,2,INK);g.rect(65,81,6,7,LAMP);g.rect(64,79,8,2,INK);// 4 lights
  if(K>1){g.rect(67,83,2,4,WHITE);g.line(65,79,68,76,INK,.5);g.line(68,76,71,79,INK,.5)}
  const p=person({hair:T.black,style:'bun',top:T.yellow,legs:T.green,reach:[33,30],hold:g=>{g.rect(33,24,6,7,WHITE);g.rect(39,26,2,3,WHITE)}});g.shadow(18,103,20);g.put(p,8,51);              // 5 characters, full color
  g.shadow(147,104,34);g.put(beast({ears:'flop',coat:T.wood}),134,63,true);
  g.limit();                                                                          // 6 few colors
  return g}
```
