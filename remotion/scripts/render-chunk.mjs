// GitHub Actions chunk renderer: env CHUNK_FRAMES="a-b" CHUNK_NAME="XX".
// Bundles, serves bundle over local HTTP, renders per-frame JPEGs via
// render-frames.mjs (PeshtigoShort, 2K scale 1.3333), encodes chunk mp4
// with image2 -framerate 30 before -i. Output out/chunks/chunk-XX.mp4.
import fs from "node:fs";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";

const range = process.env.CHUNK_FRAMES;
const name = process.env.CHUNK_NAME;
if (!range || !name) throw new Error("CHUNK_FRAMES and CHUNK_NAME env required");
const [A, B] = range.split("-").map(Number);

// Find chrome-headless-shell installed by `remotion browser ensure`
function findChrome(dir) {
  if (!fs.existsSync(dir)) return null;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { const r = findChrome(p); if (r) return r; }
    else if (e.name === "chrome-headless-shell") return p;
  }
  return null;
}
const chrome = process.env.CHROME_BIN || findChrome(path.join(process.env.HOME, ".cache/remotion"));
if (chrome) process.env.CHROME_BIN = chrome;
console.log("chrome:", chrome);

// Bundle
const bundleRun = spawnSync("node", ["scripts/bundle-only.mjs"], { encoding: "utf8" });
process.stdout.write(bundleRun.stdout || "");
if (bundleRun.status !== 0) { process.stderr.write(bundleRun.stderr || ""); throw new Error("bundle failed"); }
const serveDir = (bundleRun.stdout.match(/^SERVE_URL=(.+)$/m) || [])[1];
if (!serveDir) throw new Error("no SERVE_URL from bundle");

// Serve bundle dir
const srv = spawn("python3", ["-m", "http.server", "8931", "--bind", "127.0.0.1", "--directory", serveDir], { stdio: "ignore" });
await new Promise((r) => setTimeout(r, 1500));
try {
  const framesDir = `frames-${name}`;
  const r = spawnSync("node", ["scripts/render-frames.mjs", framesDir, range, "PeshtigoShort"], {
    stdio: "inherit",
    env: { ...process.env, SERVE_URL: "http://127.0.0.1:8931" },
  });
  if (r.status !== 0) throw new Error("render-frames failed " + r.status);
  const count = fs.readdirSync(framesDir).filter((f) => /^element-\d+\.jpeg$/.test(f)).length;
  console.log(`frames on disk ${count}/${B - A + 1}`);
  if (count !== B - A + 1) throw new Error("frame count mismatch");
  // Encode chunk mp4
  fs.mkdirSync("seq", { recursive: true });
  for (const f of fs.readdirSync(framesDir)) {
    const m = f.match(/^element-(\d+)\.jpeg$/);
    if (!m) continue;
    const dest = path.join("seq", String(Number(m[1])).padStart(6, "0") + ".jpeg");
    try { fs.unlinkSync(dest); } catch {}
    fs.symlinkSync(path.resolve(framesDir, f), dest);
  }
  fs.mkdirSync("out/chunks", { recursive: true });
  const out = `out/chunks/chunk-${name}.mp4`;
  const enc = spawnSync("ffmpeg", ["-y", "-v", "error", "-framerate", "30", "-start_number", String(A),
    "-i", "seq/%06d.jpeg", "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", out], { stdio: "inherit" });
  if (enc.status !== 0) throw new Error("ffmpeg encode failed " + enc.status);
  const probe = spawnSync("ffprobe", ["-v", "error", "-count_frames", "-select_streams", "v:0",
    "-show_entries", "stream=nb_read_frames,width,height", "-of", "csv=p=0", out], { encoding: "utf8" });
  console.log("chunk probe:", (probe.stdout || "").trim());
  console.log(`CHUNK done ${out} range=${range}`);
} finally {
  srv.kill();
}
