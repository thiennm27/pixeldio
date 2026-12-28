# Pixeldio

<p>
  <a href="https://github.com/thiennm27/pixeldio/releases"><img src="https://img.shields.io/github/v/release/thiennm27/pixeldio" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License"></a>
</p>

<b>English</b> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a>

An open source skill for Claude, Codex and other AI assistants that makes pixel art videos, GIFs and pictures. Describe a scene, and the assistant draws it in code, with captions, music and sound effects if you want them.

<img src="assets/banner.png" alt="A beekeeper, a neon DJ and a knight in three pixel art styles" width="100%">

## Features

- Short videos (MP4) with several scenes, captions, music and sound effects
- Looping GIFs, still pictures, sprite sheets and app icons
- Three styles: cozy 16-bit, neon cyberpunk and dark fantasy
- Three levels of detail, from 720p to 4K, wide, upright or square
- Text in English, Vietnamese, Chinese and other languages in Latin letters
- Everything is drawn in code, so you can change one color or translate a sign and keep the rest
- No image service to sign up or pay for

<p align="center"><img src="assets/film.gif" alt="The same short film in English, Vietnamese and Chinese" width="820"><br><sub>One film in three languages. Only the text file changes.</sub></p>

## Installation

### Claude app and claude.ai

Open **Customize > Plugins > Add > Add marketplace**, enter `thiennm27/pixeldio`, then add **Pixeldio**.

### Claude Code

```
/plugin install pixeldio --marketplace thiennm27/pixeldio
```

### Codex

Paste this into a chat, in the ChatGPT desktop app or the Codex CLI:

```
Use $skill-installer to install the skill from https://github.com/thiennm27/pixeldio/tree/main/skills/pixeldio
```

### Cursor, Antigravity, GitHub Copilot and others

```
npx skills add thiennm27/pixeldio
```

The command asks which assistants to install it for. For Grok Build, copy `skills/pixeldio` into `~/.grok/skills/`.

> [!NOTE]
> Pixeldio needs Node.js 18 or newer where your assistant runs code, and [`ffmpeg`](https://ffmpeg.org) for videos. It has been tested mostly on Claude.

## Usage

Ask for what you want in plain words:

```
Make a 15 second pixel art film about my bakery, in English and Chinese
```

```
Draw a looping GIF of a fox walking through falling leaves, square
```

```
Draw an app icon: a sleepy owl holding a lantern
```

If you leave out the kind, size, detail or language, the assistant asks before it draws. For a film, it shows you frames from every scene first. To change something, ask in the same chat: "make the umbrella red", "now in 4K".

The [guide](docs/guide.md) has more prompts, options and fixes for common problems.

## Examples

### Styles

| Cozy | Neon | Dark |
|:---:|:---:|:---:|
| ![A walk in the rain with a dog](assets/cozy.gif) | ![A food stall in a neon city](assets/neon.gif) | ![A ruined chapel at night](assets/dark.gif) |

### Levels of detail

| Coarse | Medium | Fine |
|:---:|:---:|:---:|
| ![Coarse](assets/detail-coarse.png) | ![Medium](assets/detail-medium.png) | ![Fine](assets/detail-fine.png) |

### With and without Pixeldio

Claude Sonnet 5.6 got the same request twice, a 15 second film about a small bakery. One run each, at medium effort, not touched up.

| With Pixeldio | Without |
|:---:|:---:|
| ![With Pixeldio](assets/with.gif) | ![Without](assets/without.gif) |

## Limitations

- It draws side-view scenes from scratch. It does not turn photos into pixel art.
- Fast, complex action scenes are hard for it.
- The assistant cannot hear the music, so listen to a film before you share it.
- Scripts other than Latin and Chinese need [a letter file](skills/pixeldio/code/letters/README.md).

## Contributing

Bug reports, new languages and new styles are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE). The Chinese letters come from [Fusion Pixel Font](https://github.com/TakWolf/fusion-pixel-font) under the SIL Open Font License 1.1, see [NOTICE.md](NOTICE.md).
