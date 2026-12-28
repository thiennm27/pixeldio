# Words in a picture, a GIF or a film, in one or more languages

Read this when words appear in the picture. The code is in `code/text.js`: `run.js` loads it, so you don't need to open it.

## One table per language

Words never stand in the drawing script. Beside it, make a folder `words` with one flat JSON file per language, `vi.json`, `en.json`, all with the same keys. The script asks for `w.key`. One run then draws every language, with the same picture. Another language is only another file and another run: don't touch the script, and don't read it again.

```js
make('poster',w=>{const g=new Grid(180,180,T.sky?.[1]||C('#bfe8ef'));/* ...scene... */title(g,90,16,w.name);label(g,90,140,w.line,{at:'center',max:140});g.limit();return g})
```

Write each table the way a native speaker would say it, short, not word for word. English and Vietnamese differ in length by up to a third, so leave room: plan boxes for the longest table. Keep names of products the same.

## Letters

- Included: all Latin scripts, such as Vietnamese, English, French, German, Spanish, Portuguese, Polish, Czech, Turkish, Indonesian, with their marks.
- Included with `run.js`: Chinese, simplified and traditional (`zh`, `zh-TW`). Use Chinese punctuation (，。！？「」) and no spaces between letters. A Chinese letter is 12 units wide and reads best at medium and fine; in a title use `size` 3 or more. A web page made with `bundle` has Latin letters only.
- Not included: Japanese, Korean, Thai, Arabic, Hebrew, Hindi, Greek and Russian. Say so plainly, and offer the picture with no words in it, or in a language that is included. Never mix in a system font. If the user wants to add a language, follow `code/letters/README.md`.
- A capital is 8 units high and a line 13 units; at coarse the letters are twice that, or they could not be read. So a line of 40 letters is about 230 units wide, at coarse 460.

## Functions

| Call | What it does |
|---|---|
| `label(g,x,y,words,{...})` | a box that takes its size from the words and wraps them. `at`: `left`, `center` or `right`, which point of its top `x,y` is. `max`: widest line. `h`: height there is. `align`, `fill`, `color`. `tail:[x,y]`: speech bubble pointing there. `tones:T.yellow`: a button. Gives back `{x,y,w,h}`, so the next thing can stand under or beside it |
| `text(g,x,y,words,color,{line,align,size})` | one line with no box; `line:INK` outlines it, needed straight on a scene |
| `title(g,cx,y,words,{size,tones})` | big lettering with light and shadow; it shrinks until it fits. One per picture |
| `textWidth(words)`, `wrapText(words,max)` | to plan by hand |

Buttons side by side: draw the right one first with `at:'right'`, then the next one at its `x-4`. Never give a box a fixed width for one language.

Lines that start with `CHECK:` after a run name every text that does not fit, a missing key, or a letter with no shape. Fix the words first (shorter), then the room. Look at the longest language once; the others need only a clean run.
