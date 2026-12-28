# Pixel art inside an app or a site

Read this only when a scene runs behind text or fills several zones of an app.

- Stack zones from top to bottom like one painting. Where two zones meet, draw a small scene with depth and a story, never a repeated trim.
- Text on a scene: fade the scene toward the text through 4 tones with a 4x4 Bayer dither, keep moving things out of the text area, and keep contrast at 4.5:1 or more by day and by night. Pixel fonts are for large headings only (VT323 covers Vietnamese); names, buttons and small text use a regular font.
- Cache drawn frames and redraw only what moves.

```js
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
// tones: 4 colors from strong to pale, from column x0 to x1
function fade(g,y0,y1,x0,x1,tones){for(let y=y0*K;y<y1*K;y++)for(let x=0;x<g.cw;x++){const v=Math.max(0,Math.min(2.999,(x/K-x0)/(x1-x0)*3)),n=Math.floor(v);g.dot(x,y,x/K>=x1?tones[3]:tones[(v-n)*16>BAYER[(y&3)*4+(x&3)]+.5?n+1:n])}}
```
