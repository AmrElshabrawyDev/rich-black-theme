// ====================================
// One layout for every theme file
// ====================================
// Rewrites each theme in package.json in the same shape, without changing a
// single color:
//   - top-level keys in one order: $schema, name, type, semanticHighlighting,
//     colors, semanticTokenColors, tokenColors
//   - "colors" grouped and ordered like VS Code's theme color reference
//     (scripts/color-sections.json), each group under a "// <title>" comment
//     (no blank lines between groups);
//     colors from extensions (not in that list) come last
//   - semantic tokens sorted by name; token rules keep their order (it can
//     decide which rule wins), with keys in the order name, scope, settings
//   - hex colors in upper case
// Usage:
//   pnpm themes          rewrite the theme files
//   pnpm themes --check  change nothing; exit 1 if a file is not in this layout

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { readJsonc, readThemes, root, type Theme, type TokenRule } from "./themes.ts";

interface Sections {
  sections: { title: string; ids: string[] }[];
}

const SCHEMA = "vscode://schemas/color-theme";
const TOP_LEVEL = ["$schema", "name", "type", "semanticHighlighting", "colors", "semanticTokenColors", "tokenColors"];
const SETTINGS = ["foreground", "background", "fontStyle"];
const EXTENSIONS = "Extension colors (used only when that extension is installed)";
const HEX = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

export const colorSections = (): Sections["sections"] =>
  (readJsonc("scripts/color-sections.json") as Sections).sections;

const indent = (level: number) => "  ".repeat(level);
const str = (value: string) => JSON.stringify(value);

function hex(value: string, where: string): string {
  if (!HEX.test(value)) throw new Error(`${where}: "${value}" is not a hex color`);
  return value.toUpperCase();
}

function checkKeys(object: object, allowed: string[], where: string): void {
  const extra = Object.keys(object).filter((key) => !allowed.includes(key));
  if (extra.length > 0) throw new Error(`${where}: unexpected key(s) ${extra.join(", ")}`);
}

function colorsBlock(colors: Record<string, string>, label: string): string {
  const known = new Set<string>();
  const groups = colorSections().map(({ title, ids }) => {
    ids.forEach((id) => known.add(id));
    return { title, ids: ids.filter((id) => id in colors) };
  });
  const extension = Object.keys(colors)
    .filter((id) => !known.has(id))
    .sort();
  if (extension.length > 0) groups.push({ title: EXTENSIONS, ids: extension });
  const body = groups
    .filter(({ ids }) => ids.length > 0)
    .map(({ title, ids }) =>
      [
        `${indent(2)}// ${title}`,
        ...ids.map((id) => `${indent(2)}${str(id)}: ${str(hex(colors[id] ?? "", `${label} colors.${id}`))}`),
      ].join(",\n"),
    )
    .join(",\n")
    // A comment line ends without a comma; the line before it keeps its comma
    .replace(/(\/\/ [^\n]*),\n/g, "$1\n");
  return `{\n${body}\n${indent(1)}}`;
}

function semanticBlock(tokens: NonNullable<Theme["semanticTokenColors"]>, label: string): string {
  const lines = Object.keys(tokens)
    .sort()
    .map((name) => {
      const value = tokens[name];
      const where = `${label} semanticTokenColors.${name}`;
      if (typeof value === "string") return `${indent(2)}${str(name)}: ${str(hex(value, where))}`;
      if (value === undefined) throw new Error(`${where}: missing`);
      checkKeys(value, ["foreground", "fontStyle", "bold", "italic", "underline", "strikethrough"], where);
      return `${indent(2)}${str(name)}: ${settingsObject(value, where, 2)}`;
    });
  return `{\n${lines.join(",\n")}\n${indent(1)}}`;
}

/** Settings of a token rule (or a semantic token style), keys in a fixed order. */
function settingsObject(settings: Record<string, unknown>, where: string, level: number): string {
  const order = [...SETTINGS, "bold", "italic", "underline", "strikethrough"];
  checkKeys(settings, order, where);
  const lines = order
    .filter((key) => settings[key] !== undefined)
    .map((key) => {
      const value = settings[key];
      if (typeof value === "boolean") return `${indent(level + 1)}${str(key)}: ${String(value)}`;
      if (typeof value !== "string") throw new Error(`${where}.${key}: not a string`);
      const text = key === "fontStyle" ? value : hex(value, `${where}.${key}`);
      return `${indent(level + 1)}${str(key)}: ${str(text)}`;
    });
  return `{\n${lines.join(",\n")}\n${indent(level)}}`;
}

function ruleBlock(rule: TokenRule, where: string): string {
  checkKeys(rule, ["name", "scope", "settings"], where);
  const lines: string[] = [];
  if (rule.name !== undefined) lines.push(`${indent(3)}"name": ${str(rule.name)}`);
  if (typeof rule.scope === "string") lines.push(`${indent(3)}"scope": ${str(rule.scope)}`);
  else if (Array.isArray(rule.scope))
    lines.push(`${indent(3)}"scope": [\n${rule.scope.map((s) => indent(4) + str(s)).join(",\n")}\n${indent(3)}]`);
  lines.push(`${indent(3)}"settings": ${settingsObject(rule.settings, `${where}.settings`, 3)}`);
  return `${indent(2)}{\n${lines.join(",\n")}\n${indent(2)}}`;
}

/** The theme file text in the shared layout. */
export function formatTheme(theme: Theme, label: string): string {
  checkKeys(theme, TOP_LEVEL, label);
  const parts = [
    `${indent(1)}"$schema": ${str(SCHEMA)}`,
    `${indent(1)}"name": ${str(theme.name ?? "")}`,
    `${indent(1)}"type": ${str(theme.type ?? "")}`,
  ];
  if (typeof theme.semanticHighlighting === "boolean")
    parts.push(`${indent(1)}"semanticHighlighting": ${String(theme.semanticHighlighting)}`);
  parts.push(`${indent(1)}"colors": ${colorsBlock(theme.colors, label)}`);
  if (theme.semanticTokenColors)
    parts.push(`${indent(1)}"semanticTokenColors": ${semanticBlock(theme.semanticTokenColors, label)}`);
  const rules = (theme.tokenColors ?? []).map((rule, i) => ruleBlock(rule, `${label} tokenColors[${String(i)}]`));
  parts.push(`${indent(1)}"tokenColors": [\n${rules.join(",\n")}\n${indent(1)}]`);
  return `{\n${parts.join(",\n")}\n}\n`;
}

function main(): void {
  const check = process.argv.includes("--check");
  const stale: string[] = [];
  for (const { label, path, theme } of readThemes()) {
    const file = join(root, path);
    const current = readFileSync(file, "utf8");
    const formatted = formatTheme(theme, label);
    if (formatted === current) continue;
    stale.push(path);
    if (!check) writeFileSync(file, formatted);
  }
  if (check) {
    if (stale.length > 0) {
      console.error(`❌ Not in the shared layout: ${stale.join(", ")}: run pnpm themes`);
      process.exit(1);
    }
    console.log("✅ Every theme file is in the shared layout");
    return;
  }
  console.log(stale.length > 0 ? `updated ${stale.join(", ")}` : "Nothing to update.");
}

if (process.argv[1] === join(root, "scripts", "format-themes.ts")) main();
