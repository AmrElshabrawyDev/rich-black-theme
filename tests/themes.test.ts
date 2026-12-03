// Checks every theme in package.json: it loads, and its text, comments and
// line numbers are readable on the editor background (WCAG contrast).
// Run: pnpm test

import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { contrast, opaque } from "../scripts/contrast.ts";
import { commentColors, readManifest, readThemes, root } from "../scripts/themes.ts";

const themes = readThemes();

describe("contrast helpers", () => {
  test("contrast() matches known values", () => {
    expect(contrast("#000000", "#FFFFFF").toFixed(1)).toBe("21.0");
    expect(contrast("#777777", "#FFFFFF").toFixed(2)).toBe("4.48");
  });

  test("opaque() mixes a transparent color into the background", () => {
    expect(opaque("#FFFFFF80", "#000000")).toBe("#808080");
    expect(opaque("#ABC", "#000000")).toBe("#AABBCC");
    expect(opaque("#123456", "#FFFFFF")).toBe("#123456");
    expect(() => opaque("#12345", "#000000")).toThrow("not a theme color");
    expect(() => opaque("#000000", "#FFFFFF80")).toThrow("must be opaque");
  });
});

describe("package.json", () => {
  const manifest = readManifest();

  test("links point at the current GitHub account", () => {
    for (const url of [manifest.repository.url, manifest.bugs.url, manifest.author.url]) {
      expect(url).toMatch(/^https:\/\/github\.com\/AmrElshabrawyDev(\/|$)/);
    }
  });

  test("the extension does not depend on itself", () => {
    expect(manifest.dependencies?.[manifest.name]).toBeUndefined();
  });

  test.each(manifest.contributes.themes)("$label: the theme file exists", ({ path }) => {
    expect(existsSync(join(root, path)), path).toBe(true);
  });
});

describe.each(themes)("$label", ({ label, theme }) => {
  const background = theme.colors["editor.background"];
  const ratio = (color: string) => contrast(opaque(color, background ?? ""), background ?? "");

  test("is a dark theme named like its label", () => {
    expect(theme.type).toBe("dark");
    expect(theme.name).toBe(label);
    expect(background, "editor.background").toBeTruthy();
  });

  test("code text is readable (4.5:1)", () => {
    const color = theme.colors["editor.foreground"] ?? "";
    expect(ratio(color), `editor.foreground ${color}`).toBeGreaterThanOrEqual(4.5);
  });

  test("comments are readable (3:1)", () => {
    const colors = commentColors(theme);
    expect(colors.length, "comment colors found").toBeGreaterThan(0);
    for (const color of colors) expect(ratio(color), `comment ${color}`).toBeGreaterThanOrEqual(3);
  });

  test("line numbers are readable (3:1), the current one more (4.5:1)", () => {
    const line = theme.colors["editorLineNumber.foreground"] ?? "";
    const active = theme.colors["editorLineNumber.activeForeground"] ?? "";
    expect(ratio(line), `editorLineNumber.foreground ${line}`).toBeGreaterThanOrEqual(3);
    expect(ratio(active), `editorLineNumber.activeForeground ${active}`).toBeGreaterThanOrEqual(4.5);
  });
});
