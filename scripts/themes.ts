// Reads the color themes this extension ships (the list in package.json) and
// the colors the contrast tests check. Theme files are JSON with comments, so
// they are read with jsonc-parser, the parser VS Code itself uses.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse, type ParseError } from "jsonc-parser";

export const root = join(dirname(fileURLToPath(import.meta.url)), "..");

export interface TokenRule {
  name?: string;
  scope?: string | string[];
  settings: { foreground?: string; background?: string; fontStyle?: string };
}

export interface Theme {
  name?: string;
  type?: string;
  semanticHighlighting?: boolean;
  colors: Record<string, string>;
  tokenColors?: TokenRule[];
  semanticTokenColors?: Record<string, string | { foreground?: string; fontStyle?: string }>;
}

export interface ContributedTheme {
  label: string;
  uiTheme: string;
  path: string;
}

export interface Manifest {
  name: string;
  publisher: string;
  version: string;
  repository: { url: string };
  bugs: { url: string };
  author: { url: string };
  dependencies?: Record<string, string>;
  contributes: { themes: ContributedTheme[] };
}

export function readJsonc(path: string): unknown {
  const errors: ParseError[] = [];
  const value: unknown = parse(readFileSync(join(root, path), "utf8"), errors, { allowTrailingComma: true });
  if (errors.length > 0)
    throw new Error(`${path}: ${String(errors.length)} JSON error(s), first at offset ${String(errors[0]?.offset)}`);
  return value;
}

export const readManifest = (): Manifest => readJsonc("package.json") as Manifest;

/** Each theme in package.json with its file read. */
export function readThemes(): { label: string; path: string; theme: Theme }[] {
  return readManifest().contributes.themes.map(({ label, path }) => ({ label, path, theme: readJsonc(path) as Theme }));
}

/** The scopes of a token rule, one per entry ("a, b" strings split). */
export function scopesOf(rule: TokenRule): string[] {
  const list = typeof rule.scope === "string" ? [rule.scope] : (rule.scope ?? []);
  return list
    .flatMap((s) => s.split(","))
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Every comment color in a theme: token rules for comment scopes, and the semantic "comment" token. */
export function commentColors(theme: Theme): string[] {
  const fromRules = (theme.tokenColors ?? [])
    .filter((rule) =>
      scopesOf(rule).some(
        (s) => s === "comment" || s.startsWith("comment.") || s.startsWith("punctuation.definition.comment"),
      ),
    )
    .flatMap((rule) => (rule.settings.foreground ? [rule.settings.foreground] : []));
  const semantic = theme.semanticTokenColors?.comment;
  const fromSemantic = typeof semantic === "string" ? [semantic] : semantic?.foreground ? [semantic.foreground] : [];
  return [...fromRules, ...fromSemantic];
}
