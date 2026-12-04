# Change Log 🚀

All notable changes to the "Amr Rich Theme" extension (`rich-black-theme.amr-rich-black-theme`) will be documented in this file.
This format is based on [Keep a Changelog].

## [1.6.1] - 2026-12-04 ✨

### Changed in 1.6.1 🔄

- The extension's description names all six themes (Rich Cosmic Night was missing)
- README: an Open VSX badge and link, full-window previews with the terminal, and a section on [amr-dotfiles](https://github.com/AmrElshabrawyDev/amr-dotfiles), the terminal setup in the previews

## [1.6.0] - 2026-12-04 ✨

### Added in 1.6.0 🎉

- Every theme now colors the same 418 parts of VS Code, each from its own palette: bracket pair colors, the diff editor, the overview ruler, breadcrumbs, the command center, the status bar items, debug icons, charts, inlay hints, the minimap, merge conflicts and more. Colors a theme already set did not change
- The same semantic tokens in every theme (classes, interfaces, enums, functions, methods...), in the colors each theme already gives that code, so semantic highlighting matches the syntax colors
- Error Lens colors in every theme (used only when the Error Lens extension is installed)
- `F5` in this repository opens a VS Code window with the themes from the folder (`.vscode/launch.json`)
- Tests that keep the themes in step: the same color ids, the same token rules in the same order, and the same semantic tokens in all six

### Changed in 1.6.0 🔄

- One preview image in the README with all six themes, from fresh screenshots
- Rich Night Owl is rebuilt on the token rules the other five themes share, in its own colors (each rule takes the color most of its code had before), with semantic highlighting on like the others. Types keep its lime green; some code changes color where the shared rules group scopes Night Owl colored apart
- The five Rich themes list their token rules in one order. In Rich Blue and Rich Golden, HTML and JSX tag names now take the theme's accent color, as in the other Rich themes; nothing else changed in those five
- All six theme files share one layout: the same key order, colors grouped and ordered as in VS Code's theme color reference under a comment per group (no blank lines between groups), hex colors in upper case, and the color-theme schema in every file (hover a color id in VS Code to see what it styles). No color changed
- `pnpm themes` rewrites a theme in that layout; `pnpm check` and the tests fail when a file is out of layout or uses a color id VS Code does not document

## [1.5.0] - 2026-12-04 ✨

### Changed in 1.5.0 🔄

- Comments and line numbers are easier to read: raised to at least 3:1 contrast in Rich Blue, Rich Dark, Rich Golden and Rich Night Owl (line numbers only), keeping each color's hue
- README rewritten: a contrast table measured from the theme files, correct theme names and install commands, steps for Cursor, Antigravity, VSCodium and other VS Code-based editors, and fresh previews for all six themes
- Links in the extension's manifest point to the current GitHub account

### Added in 1.5.0 🎉

- Published on Open VSX, and each release on GitHub carries the `.vsix` file
- Tests for every theme (text 4.5:1, comments and line numbers 3:1), run on each push

## [1.4.1] - 2025-06-08 ✨

### Added in 1.4.1 🎉

- Introduced "Cosmic Night" theme variant featuring:
  - Deep space-inspired dark backgrounds
  - Modern accent colors including azure blue, soft purple, and mint green
  - Enhanced UI element contrast for better readability
  - Carefully crafted syntax highlighting colors
  - Elegant transparency effects

### Changed in 1.4.1 🔄

- Updated theme naming convention for better clarity
- Enhanced overall color coordination for improved visual experience
- Refined terminal and debugging colors for better visibility

## [1.3.0] - 2025-05-22 ✨

### Added in 1.3.0 🎉

- Introduced "Rich Github" theme variant with enhanced contrast and readability
- Added support for semantic highlighting
- Improved sidebar contrast and visibility

### Changed in 1.3.0 🔄

- Enhanced syntax highlighting for popular programming languages

## [1.2.0] - 2025-04-20 ✨

### Changed in 1.2.0 🔄

- Enhanced base colors for better OLED contrast
- Improved syntax highlighting with more distinct colors
- Refined UI element colors for better visual hierarchy
- Updated semantic token colors for better code readability
- Enhanced git decoration colors
- Improved terminal colors
- Better selection and hover state colors
- Enhanced markdown syntax colors
- Improved TypeScript/React specific colors
- Better contrast for debugging colors
- Enhanced panel and notification colors

### Added in 1.2.0 🎉

- New modern dark background colors
- Enhanced accent colors for UI elements
- Better border colors for UI components
- Improved list and tree view colors

## [1.1.0] - 2025-04-16 ✨

### Added in 1.1.0 🎉

- Introduced "Rich Night Owl" theme variant with enhanced contrast and readability
- Added support for semantic highlighting
- Improved sidebar contrast and visibility

### Changed in 1.1.0 🔄

- Rebranded from "Rich Black Theme" to "Rich Dark Theme" for better clarity
- Bumped version to 1.1.0 for significant feature addition
- Enhanced syntax highlighting for popular programming languages

### Fixed 🛠️

- Ensured backward compatibility with existing user settings
- Optimized theme configurations for better performance
- Fixed terminal colors contrast issues

### Internal 🔧

- Updated package metadata and documentation
- Refined color palette definitions
- Improved build process efficiency

## [1.0.3] - 2024-12-08 🎯

- Initial public release
- Base theme implementation with focus on readability
- Core color scheme setup with developer-friendly palette

[Keep a Changelog]: http://keepachangelog.com/
