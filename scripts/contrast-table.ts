// ====================================
// The contrast table in README.md, measured from the theme files
// ====================================
// Writes the lines between the contrast-table markers in README.md, so the
// numbers there always match the themes. `pnpm check` runs it with --check.
// Usage:
//   pnpm table          write the table
//   pnpm table --check  change nothing; exit 1 if the table is out of date

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { contrast, opaque } from "./contrast.ts";
import { commentColors, readThemes, root, type Theme } from "./themes.ts";

const START = "<!-- contrast-table-start -->\n";
const END = "<!-- contrast-table-end -->";

const format = (ratio: number) => `${ratio.toFixed(1)}:1`;

function ratios(theme: Theme): { background: string; text: number; comments: number; lineNumbers: number } {
  const background = theme.colors["editor.background"] ?? "";
  const ratio = (color: string) => contrast(opaque(color, background), background);
  return {
    background,
    text: ratio(theme.colors["editor.foreground"] ?? ""),
    // The weakest comment color, if a theme has several
    comments: Math.min(...commentColors(theme).map(ratio)),
    lineNumbers: ratio(theme.colors["editorLineNumber.foreground"] ?? ""),
  };
}

/** The Markdown table, one row per theme, in package.json order, laid out as Prettier does (padded columns). */
export function contrastTable(): string {
  const header = ["Theme", "Editor background", "Code text", "Comments", "Line numbers"];
  const rows = readThemes().map(({ label, theme }) => {
    const r = ratios(theme);
    return [label, `\`${r.background.toUpperCase()}\``, format(r.text), format(r.comments), format(r.lineNumbers)];
  });
  const widths = header.map((_, i) => Math.max(...[header, ...rows].map((row) => row[i]?.length ?? 0)));
  const line = (cells: string[]) => `| ${cells.map((cell, i) => cell.padEnd(widths[i] ?? 0)).join(" | ")} |`;
  return [line(header), `| ${widths.map((w) => "-".repeat(w)).join(" | ")} |`, ...rows.map(line)].join("\n");
}

/** README.md with the lines between the markers replaced. */
export function withTable(readme: string, table: string): string {
  const from = readme.indexOf(START);
  const to = readme.indexOf(END);
  if (from === -1 || to < from) throw new Error("README.md has no contrast-table markers");
  return `${readme.slice(0, from + START.length)}\n${table}\n\n${readme.slice(to)}`;
}

function main(): void {
  const path = join(root, "README.md");
  const current = readFileSync(path, "utf8");
  const updated = withTable(current, contrastTable());
  if (process.argv.includes("--check")) {
    if (updated !== current) {
      console.error("❌ The contrast table in README.md is out of date: run pnpm table");
      process.exit(1);
    }
    console.log("✅ The contrast table in README.md matches the themes");
    return;
  }
  if (updated === current) console.log("Nothing to update.");
  else {
    writeFileSync(path, updated);
    console.log("updated README.md");
  }
}

if (process.argv[1] === join(root, "scripts", "contrast-table.ts")) main();
