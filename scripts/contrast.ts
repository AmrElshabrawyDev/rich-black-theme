// WCAG 2 contrast ratio between two "#RRGGBB" colors: 1 (same) to 21 (black on white).
// Text needs 4.5:1; shapes that carry meaning need 3:1.

function luminance(hex: string): number {
  if (!/^#[0-9A-Fa-f]{6}$/.test(hex)) throw new Error(`not a #RRGGBB color: ${hex}`);
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

/** The red, green, blue (0-255) and alpha (0-1) of "#RGB", "#RGBA", "#RRGGBB" or "#RRGGBBAA". */
function channels(color: string): [number, number, number, number] {
  let c = color.replace(/^#/, "");
  if (!/^([0-9A-Fa-f]{3,4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/.test(c)) throw new Error(`not a theme color: ${color}`);
  if (c.length <= 4) c = c.replace(/./g, (x) => x + x);
  const at = (i: number) => Number.parseInt(c.slice(i, i + 2), 16);
  return [at(0), at(2), at(4), c.length === 8 ? at(6) / 255 : 1];
}

/**
 * A theme color as the "#RRGGBB" the eye sees on an opaque background: VS Code
 * colors may have transparency ("#RRGGBBAA"), which shows the background through.
 */
export function opaque(color: string, background: string): string {
  const [r, g, b, a] = channels(color);
  const [br, bg, bb, ba] = channels(background);
  if (ba !== 1) throw new Error(`the background must be opaque: ${background}`);
  const mix = (fg: number, back: number) =>
    Math.round(fg * a + back * (1 - a))
      .toString(16)
      .padStart(2, "0");
  return `#${mix(r, br)}${mix(g, bg)}${mix(b, bb)}`.toUpperCase();
}
