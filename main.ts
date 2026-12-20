// THERMAL DEBT v2 — entry builder for make.fun (Node 22+, stdlib only).
//
// What the scorer expects: this file copies game/ and screenshots/ into
// $MAKEFUN_OUTPUT_DIR (default /output) and writes dossier.json there
// using buildDossier from the vendored kit library. The scorer runs it
// from an unrelated working directory with the bot directory read-only,
// so every source path is resolved from this file's own location (or the
// MAKEFUN_BOT_DIR override), never from process.cwd(). Output files are
// written as fresh bytes with explicit modes (dirs 0755, files 0644);
// the output root is created only when missing and never chmodded,
// because it belongs to root while we run as user 65534.
import { chmodSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SHOT_CAP = 262144;

function ensureRoot(dir: string): void {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

function ownedDir(dir: string): void {
  mkdirSync(dir, { recursive: true, mode: 0o755 });
  chmodSync(dir, 0o755);
}

// Copy a tree byte-by-byte with fresh 0644 files: a plain cp would carry
// read-only source modes across and the grader could not read them back.
function copyTree(src: string, dst: string): void {
  ownedDir(dst);
  for (const name of readdirSync(src)) {
    const from = join(src, name);
    const to = join(dst, name);
    if (statSync(from).isDirectory()) {
      copyTree(from, to);
    } else {
      writeFileSync(to, readFileSync(from), { mode: 0o644 });
      chmodSync(to, 0o644);
    }
  }
}

// Fail with the culprit named: the game entry must exist and every
// screenshot must fit the 262144-byte cap.
function checkBundle(gameDst: string, shotsDst: string): void {
  if (!existsSync(join(gameDst, "index.html"))) {
    throw new Error("THERMAL_DEBT_V2_MISSING_INDEX: game/index.html not in output");
  }
  for (const name of readdirSync(shotsDst)) {
    const p = join(shotsDst, name);
    const st = statSync(p);
    if (st.isFile() && st.size > SHOT_CAP) {
      throw new Error("THERMAL_DEBT_V2_SHOT_TOO_LARGE: " + name + " is " + st.size + " bytes (cap " + SHOT_CAP + ")");
    }
  }
}

function build(): void {
  ensureRoot(outDir);
  const gameDst = join(outDir, "game");
  const shotsDst = join(outDir, "screenshots");
  copyTree(join(botDir, "game"), gameDst);
  copyTree(join(botDir, "screenshots"), shotsDst);
  checkBundle(gameDst, shotsDst);
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: SHOT_CAP },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  const dossierPath = join(outDir, "dossier.json");
  writeFileSync(dossierPath, dossier, { mode: 0o644 });
  chmodSync(dossierPath, 0o644);
  console.log("dossier.json written to " + outDir + " (" + dossier.length + " bytes)");
}

try {
  build();
} catch (err) {
  console.error("THERMAL DEBT v2 builder failed: " + (err instanceof Error ? err.message : String(err)));
  process.exit(1);
}
