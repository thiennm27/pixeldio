# Contributing

Thanks for helping. You can write in English, Vietnamese or Chinese.

## Good first contributions

- **Try it on your assistant.** Open an issue with the assistant and model, your request, and the picture you got.
- **Add a language.** Letters for pictures: see [`letters/README.md`](skills/pixeldio/code/letters/README.md). A translated README: copy `README.md` to `README.<language>.md`, then add a link to it at the top of every README.
- **Fix words.** Native speakers catch what we miss.
- **Add a style.** One file in `skills/pixeldio/styles/`, plus a row in the table in `SKILL.md`. Look at `neon.md` for the shape of it.

## Before you open a pull request

1. Keep it to one change.
2. Draw at least one picture with it, and attach the result. For a style or a drawing helper, show coarse, medium and fine.
3. Run the check below. It needs Node.js only.
4. Use only drawings, letters and sounds you made yourself, or whose license allows it. Name the source in `NOTICE.md`. No characters or logos that belong to someone else.

```
node skills/pixeldio/code/run.js docs/examples/hello.js level=medium chosen=me out=out
```

`SKILL.md` is read by an assistant on every use, so each line there costs everyone quota. Put details in a file that is read only when needed.

By contributing you agree that your work is shared under the MIT License.
