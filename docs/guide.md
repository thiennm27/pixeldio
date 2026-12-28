# Guide

**English** · [Tiếng Việt](guide.vi.md) · [简体中文](guide.zh-CN.md)

You talk to your assistant as usual. This page shows what you can ask for.

## Your first picture

```
Draw a pixel art café on a rainy night
```

Before drawing, you get up to four short questions: kind, size, detail and language. Answer with something like `1a 2b 3b 4a`, or `ok` for the suggestions. Say "you decide" to skip them.

## What you can choose

| Choice | Options |
|---|---|
| Kind | Still picture, looping GIF, short film with captions and music (MP4) |
| Size | 720p, Full HD, 1440p, 4K; wide, upright or square; app icon |
| Detail | Coarse (chunky, 8-bit), medium, fine |
| Style | Cozy, neon, dark |
| Language | Chinese, or any language in Latin letters; several at once |

If your request already names something, you are not asked about it.

## Requests that work well

- `A 15 second film that introduces my bakery, warm music, English and Chinese, 4K`
- `A looping GIF of a fox walking through falling leaves, square`
- `A neon city street with a noodle stall, fine detail, phone wallpaper`
- `An app icon: a sleepy owl holding a lantern`

Say what is in the scene, what happens, and where you will use it. Leave the colors and the drawing to the assistant.

## Change something later

Stay in the same chat and ask for the change:

- `Make the umbrella red`: the rest stays the same.
- `Now a Vietnamese version`: only the word file is new.
- `The same in 4K`: the same code runs again.

Small changes cost far less than a new picture, so change rather than restart.

## Films

1. You get a sheet with frames from every scene first. Check the story there.
2. Then the film is made. Your assistant cannot hear it, so listen to the music yourself.

A film of 10 to 20 seconds with 3 to 6 scenes works best.

## If something goes wrong

| What you see | What to do |
|---|---|
| It draws without asking | Check that Pixeldio is installed and turned on, then start a new chat |
| No MP4 | ffmpeg is missing where your assistant runs its code. You get a GIF instead |
| Nothing runs | Node.js is missing there. Version 18 or newer is enough |
| `?` in place of a letter | That script is not included yet. [Add it](../skills/pixeldio/code/letters/README.md) |
| The picture looks weak | Try a stronger model, or ask for fewer things in the scene |

## Update or remove

- **Claude app:** in **Customize > Plugins**, select **Check for updates** on the marketplace, or turn on **Sync automatically**. **Remove** is in the plugin's menu.
- **Installed with `npx skills`:** `npx skills update`, `npx skills remove pixeldio`.

## Privacy

Pixeldio is instructions and drawing code. It connects to no service and stores nothing.
