# Films: several scenes, cuts, music, MP4

Read this for a video, after `SKILL.md`, the style file and `text.md`. The moving parts are listed below, so `motion.md` is only for a pose or loop of your own that these don't cover. The code is in `code/film.js`; `run.js` loads it. Everything is drawn by code, frame by frame; no image or video service is used.

## Order of work

1. Settle kind, size, level and languages (section 0 of `SKILL.md`), then the story: 3 to 6 scenes of 2 to 4 seconds, one idea and one short caption each. 10 to 20 seconds is plenty; 5 seconds hold two scenes.
2. Write the word tables, then the script. Run it: without a mode it writes a **frame sheet**, five frames of every scene. Look at that, not at single frames. For a longer film, show the sheet to the user and wait for a yes before the rest.
3. When the sheet is right, run once with `mp4` and all sizes and languages. Then tell the user that you cannot hear the sound, and ask them to listen.

```
node code/run.js my-film.js level=fine chosen=user                                 frame sheets, one per language
node code/run.js my-film.js mp4 level=fine size=1080p,4k lang=vi,en chosen=user    MP4s: the frames are drawn once per language
node code/run.js my-film.js gif level=fine lang=en chosen=user                      GIF, no sound
```

MP4 needs ffmpeg on the machine. Without it the run says so and stops: tell the user, offer the GIF, and install nothing by yourself.

| Film | `size` in units | Notes |
|---|---|---|
| Wide | `[320,180]`, close-up `[160,90]` | fits 720p, 1080p, 1440p and 4k at every level |
| Upright phone | `[180,320]` | captions wrap to 2 lines, so give `bar:41`. A person is small here: use it for streets and tall things |
| Upright, one or two characters | `[135,240]`, `bar:41` | 1080p and 4k only, not at coarse. This is the size for a person who does something |
| Square | `[180,180]` | `bar:41` |

A new size of the same shape, or a new language, is only a new run. Another shape is a new layout: move the things in the script. One or two characters in a wide frame look lost: bring them close with `[160,90]`, `bar:0` and the words in a `label()`, or fill the room around them. Fine shows its worth in 4K and in close-ups, and needs half-unit details on every object, or it only looks smoother; call `texture(g)` at the end of `still`: at fine it adds wood grain, grass tufts, leaves, ripples and stone to everything painted in the tones of `T.wood`, `T.grass`, `T.green`, `T.sea`, `T.sand` and `T.gray`, so give a green wall a mixed color of its own. At the other levels it does nothing.

## The script

```js
// Sample film: a baker's cat at night, then morning. words/en.json: {"night":"Somebody still wants a snack.","morning":"Fresh bread!","shop":"Bakery"}
const room=(g,dark)=>{const S=new Grid(g.w,g.h,C('#e9cfa4')),h=g.h,r=dice('jars');for(let x=0;x<g.w;x+=16)S.rect(x,0,1,h,C('#dcbd8c'));S.rect(0,h-34,g.w,34,T.wood[1]);S.rect(0,h-34,g.w,2,T.wood[0]);
  S.rect(20,24,110,4,T.wood[2]);for(let x=26,k=0;x<120;k++){const w=9+r()*6;S.part(T[['red','blue','yellow','green','pink'][k%5]],(p,m)=>p.rect(x,24-w,w,w,m));x+=w+5}S.rect(180,16,64,52,T.wood[2]);S.rect(184,20,56,44,C(dark?'#13233f':'#bfe8ef'));S.rect(211,20,2,44,T.wood[2]);
  texture(S);if(dark)S.night(.5);g.put(S,0,0);if(dark){g.oval(228,32,6,6,CREAM);g.glow(100,110,70,36)}};
const loaf=(()=>{const s=new Grid(26,16);s.part(T.orange,(p,m)=>p.oval(12.5,8,11,6,m));for(const x of[7,12,17])s.line(x,4,x+2,7,T.cream[1]);finish(s);return s});
make('bakery',film({size:[320,180],music:{bpm:120,chords:'Am F C G',quiet:[[0,2.5]]},scenes:[
  {dur:2.5,say:'night',still:g=>room(g,true),draw(g,{t,i}){const x=snap(lerp(-50,120,ease.out(seg(t,0,1.4))));const F=g.h-8;g.shadow(x+8,F,34);g.put(t<1.4?walkBeast(i*2,{cat:true,coat:T.gray}):beast({cat:true,coat:T.gray,pose:'sit',wag:hold(i,[0,6],[2,6]),mood:blink(i,[19])}),x,F-40);
    g.shadow(212,F,20);g.put(loaf(),209,F-14);if(t>1.6)pop(g,(s=>(text(s,3,7,'!',T.red[1],{line:INK}),s))(new Grid(10,22)),x+46,F-46,ease.back(seg(t,1.6,1.8)))},cues:[{t:1.6,s:'ding',n:76}]},
  {dur:2.5,say:'morning',enter:{type:'iris',dur:.5,at:[222,136]},still:g=>room(g,false),draw(g,{t,i,w}){const F=g.h-8;label(g,76,44,w.shop,{at:'center',tones:T.red,color:WHITE});g.shadow(132,F,22);g.put(person({hair:T.brown,style:'bun',top:T.blue,apron:T.cream,mood:'happy',reach:hold(i,[[31,31],4],...WAVE,[[31,31],4])}),120,F-51);
    for(let k=0;k<3;k++){const p=seg(t,.5+k*.25,.7+k*.25);if(p>0){g.shadow(212+k*28,F,18);pop(g,loaf(),222+k*28,F-6,ease.back(p))}}},cues:[0,1,2].map(k=>({t:.5+k*.25,s:'pop',n:67+k*4}))}]}));
```

- **`make(name,film({...}))`**, `film`: `size`, `bar` (height of the caption strip, 0 for none), `scenes`, `music`, `fps` (24).
- **A scene:** `dur` in seconds; `say`, the key of its caption, typed out by itself; `enter`, the cut into it; `still(g,{w})`, drawn once: everything that never moves; `draw(g,{t,i,n,w})`, every frame: `t` seconds since the scene began; `i` counts 10 a second whatever `fps` is, and `n` is `i` at the end of the scene, both for the motion functions; `cam(t)`, a shift `[dx,dy]`, for example two units to and fro for a bump; `cues`, the sounds. The drawing area is `size` minus `bar`, and at coarse the strip is twice as high: count from `g.w` and `g.h`. Going from medium to fine or back needs only a run; for coarse the words take twice the room, so plan the film for it from the start.
- **Cuts:** `iris` (with `at:[x,y]`), `wipe`, `blocks`, `up`, `left`, `cut`. 0.4 to 0.5 seconds. The next scene is already running under the cut, so start its action after about 0.4.
- **Timing:** `seg(t,a,b)` runs from 0 to 1 between two times; put it into `ease.out`, `ease.io` or `ease.back`, then into `lerp(from,to,p)` or `pop(g,sprite,cx,cy,p)`. `along(t,[[time,x,y],...])` moves a hand or a flying thing. Write each time once, as a constant, and use it for the picture and for its sound.
- **Motion functions**, `i` and `n` as above: `walkPerson(i,{...})` and `walkBeast(i,{...})`, 8 counts to a step cycle, 40 and 20 units a second; `hold(i,[pose,counts],...)` for held poses; `...WAVE` inside `hold` for a raised, waving hand; `blink(i,[counts])` for `mood`; `swing(i,n,units,times)`; `lean(sprite,units)` for plants and flags; `squash(sprite,row,units)` for breathing; `rain`, `flakes` as `(g,i,n,{count})`; `smoke(g,x,y,i,n,{h})`; `waves(g,y0,y1,i,n)`; `scroll(g,strip,x,y)`.
- **Speed:** what is costly and stays the same, such as a character in one pose, is made once outside `draw` or kept in a `Map` by pose.
- **Holding and pouring:** `hold(g)` of `person()` draws the tool at the hand, which stands at `reach`. Draw drops and steam after the person, from the spout.
- **A thing that changes** (off, on, broken) keeps its place; change pose, eye and color at one moment, with a sound.
- **Music:** `{bpm,chords,melody,quiet,volume}`. At 120 bpm a beat is half a second, so cuts on half seconds land on the beat. `melody` is a list of notes in eighths, 60 is middle C, 0 a rest; leave it out and one is made. Calm films: 80 to 100 bpm, minor chords, `quiet` over the whole length.
- **Sounds:** `pop`, `ding` (both take `n`, a note), `click`, `whoosh` (`dur`), `paper`, `chug`, `toot`, `horn`, `puff`, `wrench`, `fix` (success), `waves` (`dur`). Every cut brings its own `whoosh`. For another one: `FX.name=(k,c)=>k.tone(c.t,.2,440,220,{wave:'tri',vol:.2})`.

## Before showing it

1. Frame sheet: does each scene show its idea without the caption? Does anything stand half outside, cover a face or hide a word? Do people and things keep size and clothes from scene to scene?
2. No line that starts with `CHECK:`.
3. Say the length, sizes, level and languages, and that nobody has listened to the sound yet. Keep the script and the tables: they are the film.
