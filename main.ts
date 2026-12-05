// Rapid BTC Call Sprint — entry program (node22, no network, deterministic).
// Live price grounded at build time: BTC $44,420 (CoinGecko, 07:57 WIB 5 Dec 2026),
// down from ~$45,363 at 07:21 WIB — already through $46k and $45k.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Read: the $46k break was not a wick — price kept sliding through $45k
// within the hour ($45,363 -> $44,420), so the move is momentum, not noise.
// A reclaim of $46k kills the thesis; until then shorts hold the tape.
const ENTRY =
  "SHORT — BTC $44,420 sliced $45k after losing $46k; sellers in control, target $42,500 in 24h, wrong above $46,000";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
