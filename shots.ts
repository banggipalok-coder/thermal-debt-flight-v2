// THERMAL DEBT v2 screenshotter: renders game/index.html?demo=1&scene=1..4
// at 1280x800 with headless Chromium, then compresses each PNG with
// Python/PIL (truecolor optimize first; 256-colour palette only when a
// scene still exceeds the 262144-byte cap).
// Usage (from the repo root): node shots.ts
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const CAP = 262144;
const repoDir = dirname(fileURLToPath(import.meta.url));
const chrome =
  process.env.CHROME_BIN ??
  join(homedir(), ".cache/ms-playwright/chromium-1255/chrome-linux64/chrome");
if (!existsSync(chrome)) throw new Error("Chromium not found at " + chrome);

const shotsDir = join(repoDir, "screenshots");
const tmpDir = join(repoDir, "tmp-shots");
mkdirSync(shotsDir, { recursive: true });
mkdirSync(tmpDir, { recursive: true });

const scenes: Array<[string, string]> = [
  ["1", "01-cover.png"],
  ["2", "02-dive.png"],
  ["3", "03-landing.png"],
  ["4", "04-menu.png"],
];
const pageUrl = pathToFileURL(join(repoDir, "game", "index.html")).href;

const squeeze = `
import os, sys
from PIL import Image
src, dst, cap = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = Image.open(src).convert('RGB')
im.save(dst, optimize=True, compress_level=9)
if os.path.getsize(dst) > cap:
    im.quantize(colors=256, method=Image.MEDIANCUT, dither=Image.FLOYDSTEINBERG).save(dst, optimize=True)
print(dst, os.path.getsize(dst))
`;

for (const [scene, outName] of scenes) {
  const raw = join(tmpDir, "demo" + scene + ".png");
  execFileSync(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--hide-scrollbars",
    "--window-size=1280,800",
    "--virtual-time-budget=5000",
    "--screenshot=" + raw,
    pageUrl + "?demo=1&scene=" + scene,
  ], { stdio: "inherit" });
  const out = join(shotsDir, outName);
  execFileSync("python3", ["-c", squeeze, raw, out, String(CAP)], { stdio: "inherit" });
  const size = statSync(out).size;
  if (size > CAP) throw new Error(outName + " is " + size + " bytes, over the " + CAP + " cap");
}
console.log("screenshots done");
