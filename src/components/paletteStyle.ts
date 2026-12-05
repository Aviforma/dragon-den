import type { CSSProperties } from "react";
import { textOn } from "@/lib/palette";
import type { Palette } from "@/lib/types";

/** Turns a dragon's palette into CSS variables for its page or card. */
export function paletteStyle(p: Palette): CSSProperties {
  return {
    "--primary": p.primary,
    "--secondary": p.secondary,
    "--detail": p.detail,
    "--btn": p.primary,
    "--btn-text": textOn(p.primary),
  } as CSSProperties;
}
