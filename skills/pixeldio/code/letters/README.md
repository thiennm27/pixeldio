# Letters

- Latin letters, with Vietnamese marks: drawn for Pixeldio, in `../text.js`.
- `zh-1.b64` and `zh-2.b64`, one set in two files: Chinese, simplified and traditional, and its punctuation. Converted from [Fusion Pixel Font](https://github.com/TakWolf/fusion-pixel-font), 12px, SIL Open Font License 1.1, see `zh-LICENSE.txt`. Fusion Pixel Font builds its 12px letters mainly on [Ark Pixel Font](https://github.com/TakWolf/ark-pixel-font) and [Cubic 11](https://github.com/ACh-K/Cubic-11), both under the same license. Both files stay under that license; everything else in Pixeldio is MIT.

## Add a language

Put a text file named after the language here, such as `ru.txt`. One letter a line: the letter, a space, then its rows from top to bottom, `#` for a dot and `.` for none, with `/` between rows.

```
Ж #..#..#/#..#..#/.#.#.#./..###../.#.#.#./#..#..#/#..#..#/#..#..# thin
```

- The first row is the top of a capital; a capital is 8 rows high. Rows 9 to 11 hang under the line. Start a lower-case letter with two empty rows (`./.`).
- Up to 12 dots wide. Strokes get one dot thicker to the right, as in the Latin letters. End the line with ` thin` for dense letters that would clog.
- Give a letter with a mark, such as `Й`, a line of its own. For rows above a capital, end the line with ` up2`: the first two rows then stand above it.
- Every `.txt` file here is loaded by itself. Then add `words/<language>.json` beside your drawing and run it with `lang=<language>`.

Only add letters you drew yourself or whose license allows it, and name the source here. Scripts whose letters join or change shape, such as Arabic, Hindi and Thai, need more than this file.
