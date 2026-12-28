# Pixeldio

<p>
  <a href="https://github.com/thiennm27/pixeldio/releases"><img src="https://img.shields.io/github/v/release/thiennm27/pixeldio" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License"></a>
</p>

<a href="README.md">English</a> · <a href="README.vi.md">Tiếng Việt</a> · <b>简体中文</b>

一个开源技能（skill），面向 Claude、Codex 等 AI 助手，用来制作像素画视频、GIF 和图片。你描述场景，助手用代码把它画出来，还可以加上字幕、音乐和音效。

<img src="assets/banner.png" alt="养蜂人、霓虹 DJ 和骑士，三种像素画风格" width="100%">

## 功能

- 多场景短视频（MP4），带字幕、音乐和音效
- 循环 GIF、静态图片、精灵图和应用图标
- 三种风格：温馨 16-bit、霓虹赛博朋克、暗黑奇幻
- 三档精细度，从 720p 到 4K，横版、竖版或方形
- 支持中文、英文、越南文以及其他使用拉丁字母的语言
- 全部用代码绘制，可以只改一种颜色或翻译一块招牌，其余保持不变
- 不用注册任何生图服务，也不用为此付费

<p align="center"><img src="assets/film.gif" alt="同一部短片的英文版、越南文版和中文版" width="820"><br><sub>同一部短片，三种语言，只有文字文件不同。</sub></p>

## 安装

### Claude 应用和 claude.ai

打开 **Customize > Plugins > Add > Add marketplace**，输入 `thiennm27/pixeldio`，然后添加 **Pixeldio**。

### Claude Code

```
/plugin install pixeldio --marketplace thiennm27/pixeldio
```

### Codex

在 ChatGPT 桌面应用或 Codex CLI 的对话里粘贴：

```
Use $skill-installer to install the skill from https://github.com/thiennm27/pixeldio/tree/main/skills/pixeldio
```

### Cursor、Antigravity、GitHub Copilot 等

```
npx skills add thiennm27/pixeldio
```

运行后会询问要安装到哪些助手。Grok Build 请把 `skills/pixeldio` 复制到 `~/.grok/skills/`。

> [!NOTE]
> 助手运行代码的环境需要 Node.js 18 或更新版本，制作视频还需要 [`ffmpeg`](https://ffmpeg.org)。Pixeldio 主要在 Claude 上测试过。

## 使用

用平常的话提出要求：

```
做一部 15 秒的像素画短片介绍我的面包店，中文和英文各一版
```

```
画一个循环 GIF：狐狸走过飘落的树叶，方形
```

```
画一个应用图标：提着灯笼的困倦猫头鹰
```

如果没有说明类型、尺寸、精细度或语言，助手会在动笔前询问。制作短片时，会先给你看每个场景的画面。想修改时，在同一个对话里直接说：“把伞改成红色”“再来一个 4K 版”。

[使用指南](docs/guide.zh-CN.md)里有更多示例、选项和常见问题的解决办法。

## 示例

### 风格

| 温馨 | 霓虹 | 暗黑 |
|:---:|:---:|:---:|
| ![雨中遛狗](assets/cozy.gif) | ![霓虹都市里的小吃摊](assets/neon.gif) | ![夜色中的废弃教堂](assets/dark.gif) |

### 精细度

| 粗 | 中 | 细 |
|:---:|:---:|:---:|
| ![粗](assets/detail-coarse.png) | ![中](assets/detail-medium.png) | ![细](assets/detail-fine.png) |

### 使用与不使用 Pixeldio 的对比

Claude Sonnet 5.6 两次收到同样的要求：一部 15 秒的小面包店短片。每方各运行一次，medium 推理强度，未经修改。

| 使用 Pixeldio | 不使用 |
|:---:|:---:|
| ![使用 Pixeldio](assets/with.gif) | ![不使用](assets/without.gif) |

## 限制

- 它从零绘制侧视角场景，不能把照片转成像素画。
- 快速复杂的动作场景比较难做。
- 助手听不到音乐，分享短片前请自己先听一遍。
- 拉丁字母和中文以外的文字需要添加[字形文件](skills/pixeldio/code/letters/README.md)。

## 参与贡献

欢迎反馈问题、添加新语言和新风格。详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可证

[MIT](LICENSE)。中文像素字形来自 [Fusion Pixel Font](https://github.com/TakWolf/fusion-pixel-font)，采用 SIL Open Font License 1.1，详见 [NOTICE.md](NOTICE.md)。
