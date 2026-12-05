/** Site-wide background every dragon page sits on. */
export const PAGE_BACKGROUND = "#FFF6EA";
/** WCAG AA minimum for normal-size text. */
export const MIN_CONTRAST = 4.5;

const HEX = /^#[0-9a-fA-F]{6}$/;

export function isHexColor(value: string): boolean {
  return HEX.test(value);
}

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Text drawn on top of a filled button in this color: white if readable, else near-black. */
export function textOn(fill: string): string {
  return contrastRatio(fill, "#FFFFFF") >= MIN_CONTRAST ? "#FFFFFF" : "#1F1A17";
}
