<div align="center">
  <img src="assets/amr250.png" alt="Amr Rich Theme icon" width="96" height="96">

  <h1>Amr Rich Theme</h1>

  <p>Six dark color themes for VS Code and the editors built on it: Rich Github, Night Owl, Blue, Dark, Golden and Cosmic Night. Every theme is tested so its code text, comments and line numbers stay readable.</p>

  <p>
    <a href="https://marketplace.visualstudio.com/items?itemName=rich-black-theme.amr-rich-black-theme"><img src="https://img.shields.io/visual-studio-marketplace/v/rich-black-theme.amr-rich-black-theme?style=flat-square&amp;label=Marketplace" alt="Marketplace version"></a>
    <a href="https://marketplace.visualstudio.com/items?itemName=rich-black-theme.amr-rich-black-theme"><img src="https://img.shields.io/visual-studio-marketplace/i/rich-black-theme.amr-rich-black-theme?style=flat-square&amp;label=installs" alt="Marketplace installs"></a>
    <a href="https://github.com/AmrElshabrawyDev/rich-black-theme/actions/workflows/test.yml"><img src="https://github.com/AmrElshabrawyDev/rich-black-theme/actions/workflows/test.yml/badge.svg?branch=main" alt="Tests"></a>
  </p>
</div>

## The themes

| Theme                 | Feel                                                  |
| --------------------- | ----------------------------------------------------- |
| **Rich Github**       | GitHub's dark colors, with brighter text              |
| **Rich Night Owl**    | Deep blue background, soft text for late hours        |
| **Rich Blue**         | Dark violet-blue background, cool accents             |
| **Rich Dark**         | Dark navy background, muted blue-gray text            |
| **Rich Golden**       | Near-black background, warm golden text               |
| **Rich Cosmic Night** | Near-black background, azure, purple and mint accents |

<details>
<summary><strong>Rich Github</strong> preview</summary>
<img width="100%" src="./assets/rich-github.jpg" alt="Rich Github theme: a TypeScript file, the file explorer and the terminal in VS Code">
</details>

<details>
<summary><strong>Rich Night Owl</strong> preview</summary>
<img width="100%" src="./assets/night-owl.jpg" alt="Rich Night Owl theme: a TypeScript file, the file explorer and the terminal in VS Code">
</details>

<details>
<summary><strong>Rich Blue</strong> preview</summary>
<img width="100%" src="./assets/rich-blue.jpg" alt="Rich Blue theme: a TypeScript file, the file explorer and the terminal in VS Code">
</details>

<details>
<summary><strong>Rich Dark</strong> preview</summary>
<img width="100%" src="./assets/rich-dark.jpg" alt="Rich Dark theme: a TypeScript file, the file explorer and the terminal in VS Code">
</details>

<details>
<summary><strong>Rich Golden</strong> preview</summary>
<img width="100%" src="./assets/rich-golden.jpg" alt="Rich Golden theme: a TypeScript file, the file explorer and the terminal in VS Code">
</details>

<details>
<summary><strong>Rich Cosmic Night</strong> preview</summary>
<img width="100%" src="./assets/rich-cosmic-night.jpg" alt="Rich Cosmic Night theme: a TypeScript file, the file explorer and the terminal in VS Code">
</details>

### Readable, and tested

Contrast ratios on the editor background (WCAG 2). Text needs 4.5:1 to read
comfortably; comments and line numbers are kept at 3:1 or more, so they stay
quieter than code without fading out. The tests fail if any theme drops below
these numbers, and this table is generated from the theme files.

<!-- contrast-table-start -->

| Theme             | Editor background | Code text | Comments | Line numbers |
| ----------------- | ----------------- | --------- | -------- | ------------ |
| Rich Blue         | `#191720`         | 11.0:1    | 3.1:1    | 3.1:1        |
| Rich Dark         | `#121726`         | 10.5:1    | 3.1:1    | 3.1:1        |
| Rich Night Owl    | `#011627`         | 13.5:1    | 3.9:1    | 3.1:1        |
| Rich Github       | `#0D1117`         | 17.4:1    | 3.6:1    | 3.6:1        |
| Rich Golden       | `#000814`         | 18.4:1    | 3.1:1    | 3.1:1        |
| Rich Cosmic Night | `#101014`         | 11.8:1    | 3.1:1    | 3.1:1        |

<!-- contrast-table-end -->

## Install

### VS Code

Open the Extensions view (`Ctrl+Shift+X`, or `Cmd+Shift+X` on macOS), search for
**Amr Rich Theme** and click **Install**. Or press `Ctrl+P` and paste:

```text
ext install rich-black-theme.amr-rich-black-theme
```

From a terminal:

```bash
code --install-extension rich-black-theme.amr-rich-black-theme
```

### Cursor, Antigravity, VSCodium and other VS Code-based editors

Search for **Amr Rich Theme** in the editor's Extensions view. These editors may
use a different extension store than VS Code; if the theme is not listed there:

1. Download the `.vsix` file from the [latest release](https://github.com/AmrElshabrawyDev/rich-black-theme/releases/latest).
2. In the editor, open the Command Palette (`Ctrl+Shift+P`) and run **Extensions: Install from VSIX...**
3. Pick the file you downloaded.

## Choose a theme

Press `Ctrl+K` then `Ctrl+T` (`Cmd+K` `Cmd+T` on macOS) and pick one of the six
themes. Or set it in `settings.json`, using one of these exact names:
`Rich Github`, `Rich Night Owl`, `Rich Blue`, `Rich Dark`, `Rich Golden`,
`Rich Cosmic Night`.

```json
{
  "workbench.colorTheme": "Rich Github"
}
```

### The same colors in your terminal

Rich Github's terminal colors are the base of
[amr-dotfiles](https://github.com/AmrElshabrawyDev/amr-dotfiles): one prompt and
one palette for zsh, bash and PowerShell, with a matching Windows Terminal scheme.

## Recommended settings

Optional: the settings the previews were taken with. The last three need the
extensions they name (Indent Rainbow, Material Icon Theme and Fluent Icons).

```json
{
  "workbench.colorTheme": "Rich Github",
  "editor.fontFamily": "Cascadia Code, Fira Code, monospace",
  "editor.fontSize": 16,
  "editor.lineHeight": 30,
  "editor.fontLigatures": true,
  "editor.renderLineHighlight": "gutter",
  "editor.cursorBlinking": "expand",
  "editor.cursorSmoothCaretAnimation": "on",
  "terminal.integrated.fontFamily": "MesloLGS NF",
  "indentRainbow.indicatorStyle": "light",
  "workbench.iconTheme": "material-icon-theme",
  "workbench.productIconTheme": "fluent-icons"
}
```

## Development

Needs Node.js 22.18 or newer and pnpm.

```bash
pnpm install
```

```bash
pnpm check
```

`pnpm check` runs ESLint, Prettier, the TypeScript check, the contrast-table
check and the tests. Press `F5` in VS Code to open a window with the themes
from this folder, and `pnpm package` builds the `.vsix`.

Issues and ideas are welcome in [GitHub issues](https://github.com/AmrElshabrawyDev/rich-black-theme/issues).
See the [changelog](CHANGELOG.md) for what changed in each version.

## License

MIT © 2024–2026 Amr Elshabrawy

---

<div align="center">
  <a href="https://amrelshabrawydev.github.io">
    <img src="https://amrelshabrawydev.github.io/logo-512.png" alt="Amr Elshabrawy logo" width="72" height="72">
  </a>

  <p><strong>Amr Elshabrawy</strong> · Front-End Developer · React, Next.js &amp; TypeScript</p>

  <p>
    <a href="https://amrelshabrawydev.github.io"><img src="https://img.shields.io/badge/Website-003543?style=for-the-badge&amp;logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjRDJGRjVFIiBzdHJva2Utd2lkdGg9IjIiPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjkuNSIvPjxlbGxpcHNlIGN4PSIxMiIgY3k9IjEyIiByeD0iNCIgcnk9IjkuNSIvPjxwYXRoIGQ9Ik0yLjUgMTJoMTlNNCA3aDE2TTQgMTdoMTYiLz48L2c%2BPC9zdmc%2B" alt="Website"></a>
    <a href="https://www.linkedin.com/in/amr-elshabrawy-dev"><img src="https://img.shields.io/badge/LinkedIn-003543?style=for-the-badge&amp;logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPGcgZmlsbD0iIzAwODdEOCI%2BPGNpcmNsZSBjeD0iNSIgY3k9IjUiIHI9IjIuNCIvPjxyZWN0IHg9IjMiIHk9IjkiIHdpZHRoPSI0IiBoZWlnaHQ9IjEyIi8%2BPHBhdGggZD0iTTkgOWgzLjh2MS43QzEzLjUgOS42IDE1IDkgMTYuNSA5IDE5LjYgOSAyMSAxMSAyMSAxNC4zVjIxaC00di02LjJjMC0xLjYtLjYtMi41LTEuOS0yLjUtMS40IDAtMi4xIDEtMi4xIDIuNVYyMUg5eiIvPjwvZz48L3N2Zz4%3D" alt="LinkedIn"></a>
    <a href="https://github.com/AmrElshabrawyDev"><img src="https://img.shields.io/badge/GitHub-003543?style=for-the-badge&amp;logo=github&amp;logoColor=FFFFFF" alt="GitHub"></a>
    <a href="https://mostaql.com/u/Amr_Elshabrawy"><img src="https://img.shields.io/badge/Mostaql-003543?style=for-the-badge&amp;logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPGcgZmlsbD0iIzIwQjJBQSI%2BPHBhdGggZD0iTTkgM2g2YTIgMiAwIDAgMSAyIDJ2MmgtMlY1SDl2Mkg3VjVhMiAyIDAgMCAxIDItMnoiLz48cmVjdCB4PSIyIiB5PSI3IiB3aWR0aD0iMjAiIGhlaWdodD0iMTMiIHJ4PSIyIi8%2BPC9nPjwvc3ZnPg%3D%3D" alt="Mostaql"></a>
    <a href="https://khamsat.com/user/amrelshabrawydev"><img src="https://img.shields.io/badge/Khamsat-003543?style=for-the-badge&amp;logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPGcgZmlsbD0iI0ZGQTA3QSI%2BPHBhdGggZD0iTTkgM2g2YTIgMiAwIDAgMSAyIDJ2MmgtMlY1SDl2Mkg3VjVhMiAyIDAgMCAxIDItMnoiLz48cmVjdCB4PSIyIiB5PSI3IiB3aWR0aD0iMjAiIGhlaWdodD0iMTMiIHJ4PSIyIi8%2BPC9nPjwvc3ZnPg%3D%3D" alt="Khamsat"></a>
    <a href="https://wa.me/201202546653"><img src="https://img.shields.io/badge/WhatsApp-003543?style=for-the-badge&amp;logo=whatsapp&amp;logoColor=33DD2D" alt="WhatsApp"></a>
    <a href="https://www.x.com/AmrElshabr43803"><img src="https://img.shields.io/badge/X-003543?style=for-the-badge&amp;logo=x&amp;logoColor=FFFFFF" alt="X"></a>
    <a href="mailto:amrelshabrawy.dev@gmail.com"><img src="https://img.shields.io/badge/Email-003543?style=for-the-badge&amp;logo=gmail&amp;logoColor=F1184C" alt="Email"></a>
  </p>

  <p>Need a fast, SEO-ready website or web app in Arabic &amp; English? <a href="https://amrelshabrawydev.github.io/contact">Let's talk</a>.</p>
</div>
