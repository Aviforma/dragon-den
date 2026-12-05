// Checks every sample dragon's colors are readable on the page background (4.5:1 or better).
// Run: npm run check:palettes
import { sampleDragons } from "../src/lib/sample-dragons.ts";
import { contrastRatio, isHexColor, MIN_CONTRAST, PAGE_BACKGROUND } from "../src/lib/palette.ts";

let failed = false;
for (const d of sampleDragons) {
  for (const [role, color] of Object.entries(d.palette)) {
    const ok = isHexColor(color) && contrastRatio(color, PAGE_BACKGROUND) >= MIN_CONTRAST;
    const ratio = isHexColor(color) ? contrastRatio(color, PAGE_BACKGROUND).toFixed(2) : "bad hex";
    if (!ok) failed = true;
    console.log(`${ok ? "ok  " : "FAIL"} ${d.name.padEnd(8)} ${role.padEnd(9)} ${color} ${ratio}:1`);
  }
}
process.exit(failed ? 1 : 0);
