# Change Log 🚀

All notable changes to the "Amr Rich Theme" extension (`rich-black-theme.amr-rich-black-theme`) will be documented in this file.
This format is based on [Keep a Changelog].

## [Unreleased]

### Changed 🔄

- All six theme files share one layout: the same key order, colors grouped and ordered as in VS Code's theme color reference under a comment per group, hex colors in upper case, and the color-theme schema in every file (hover a color id in VS Code to see what it styles). No color changed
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
