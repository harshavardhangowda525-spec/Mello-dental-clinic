// Turns the PNG renders into the responsive WebP files the site serves.
// Usage: node tools/images.mjs <folder with f_*.png, poster00.png and xNN.png>
import sharp from "sharp";
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
const src = process.argv[2], out = "public/img";
mkdirSync(out + "/turn", { recursive: true }); mkdirSync(out + "/turn-s", { recursive: true });
const jobs = [];
for (const f of readdirSync(src)) {
  const p = `${src}/${f}`; let m;
  if ((m = f.match(/^f_(.+)\.png$/))) for (const w of m[1].startsWith("g_") && m[1] !== "g_portrait" ? [480, 800, 1200] : [480, 800]) jobs.push([p, w, `${out}/${m[1]}-${w}.webp`, 80]);
  else if (f === "poster00.png") for (const w of [480, 1000]) jobs.push([p, w, `${out}/tooth-${w}.webp`, 84]);
  else if ((m = f.match(/^x(\d+)\.png$/))) { jobs.push([p, 640, `${out}/turn/${m[1]}.webp`, 74]); jobs.push([p, 420, `${out}/turn-s/${m[1]}.webp`, 70]); }
}
for (const [p, w, o, quality] of jobs) await sharp(p).resize(w).webp({ quality, alphaQuality: 88, effort: 5 }).toFile(o);
// Pack each turntable into one file: 120 uint32 sizes, then the frames.
for (const d of ["turn", "turn-s"]) {
  const b = readdirSync(`${out}/${d}`).sort((x, y) => parseInt(x) - parseInt(y)).map((f) => readFileSync(`${out}/${d}/${f}`));
  if (b.length) writeFileSync(`${out}/${d}.bin`, Buffer.concat([Buffer.from(new Uint32Array(b.map((x) => x.length)).buffer), ...b]));
  rmSync(`${out}/${d}`, { recursive: true });
}
console.log(jobs.length, "images");
