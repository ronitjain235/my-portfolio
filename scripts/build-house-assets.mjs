#!/usr/bin/env node
/**
 * Downloads the CC0 house assets from Poly Haven and writes web-ready copies
 * to public/house/. Raw downloads go to assets-src/ (git-ignored).
 *
 *   node scripts/build-house-assets.mjs
 *
 * Models: glTF 1k -> meshopt-compressed .glb with WebP textures (<=1024px).
 * Textures: 1k JPG -> WebP. Environment: 1k .hdr copied as-is.
 * Every asset is CC0 (https://polyhaven.com/license); see public/house/CREDITS.md.
 */
import { execFileSync } from "node:child_process";
import { createWriteStream } from "node:fs";
import { mkdir, writeFile, stat, copyFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(root, "assets-src");
const OUT = join(root, "public", "house");
const API = "https://api.polyhaven.com";
const UA = { "User-Agent": "portfolio-asset-script" };

/** Furniture and props (Poly Haven model ids). */
export const MODELS = [
  "sofa_03",
  "modern_coffee_table_01",
  "side_table_01",
  "modern_arm_chair_01",
  "mid_century_lounge_chair",
  "potted_plant_02",
  "potted_plant_04",
  "planter_box_01",
  "modern_ceiling_lamp_01",
  "metal_office_desk",
  "GreenChair_01",
  "desk_lamp_arm_01",
  "steel_frame_shelves_01",
  "painted_wooden_bench",
  "hanging_picture_frame_01",
];

/** Surface textures: id -> maps to fetch. */
export const TEXTURES = {
  oak_wood_planks: ["Diffuse", "nor_gl", "Rough"],
  white_plaster_02: ["Diffuse", "nor_gl"],
  concrete_tile_facade: ["Diffuse", "nor_gl", "Rough"],
  castle_wall_slates: ["Diffuse", "nor_gl"],
  rectangular_paving: ["Diffuse", "nor_gl"],
  sparse_grass: ["Diffuse"],
};

const HDRI = "kiara_8_sunset";

async function json(url) {
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}

async function download(url, file) {
  try {
    await stat(file);
    return; // cached
  } catch {}
  if (!url.startsWith("https://dl.polyhaven.org/")) throw new Error(`unexpected host: ${url}`);
  await mkdir(dirname(file), { recursive: true });
  const r = await fetch(url, { headers: UA });
  if (!r.ok || !r.body) throw new Error(`${r.status} ${url}`);
  await pipeline(Readable.fromWeb(r.body), createWriteStream(file));
}

/** Keeps a relative path inside its base directory. */
function safeJoin(base, rel) {
  const p = resolve(base, rel);
  if (!p.startsWith(base + "/")) throw new Error(`path escapes ${base}: ${rel}`);
  return p;
}

async function model(id) {
  const files = await json(`${API}/files/${id}`);
  const g = files.gltf["1k"].gltf;
  const dir = join(SRC, "models", id);
  const gltf = safeJoin(dir, `${id}.gltf`);
  await download(g.url, gltf);
  for (const [rel, f] of Object.entries(g.include)) await download(f.url, safeJoin(dir, rel));
  const out = join(OUT, "models", `${id}.glb`);
  await mkdir(dirname(out), { recursive: true });
  const cli = join(root, "node_modules", ".bin", "gltf-transform");
  execFileSync(
    cli,
    ["optimize", gltf, out, "--compress", "meshopt", "--texture-compress", "webp", "--texture-size", "1024", "--simplify", "false"],
    { stdio: "inherit" },
  );
}

async function texture(id, maps) {
  const files = await json(`${API}/files/${id}`);
  for (const map of maps) {
    const f = files[map]["1k"].jpg;
    const raw = join(SRC, "textures", id, `${map}.jpg`);
    await download(f.url, raw);
    const name = { Diffuse: "diff", nor_gl: "nor", Rough: "rough" }[map];
    const out = join(OUT, "tex", `${id}_${name}.webp`);
    await mkdir(dirname(out), { recursive: true });
    await sharp(raw).resize(1024, 1024, { fit: "inside" }).webp({ quality: name === "diff" ? 82 : 90 }).toFile(out);
  }
}

async function hdri(id) {
  const files = await json(`${API}/files/${id}`);
  const raw = join(SRC, "hdri", `${id}_1k.hdr`);
  await download(files.hdri["1k"].hdr.url, raw);
  const out = join(OUT, "env", `${id}_1k.hdr`);
  await mkdir(dirname(out), { recursive: true });
  await copyFile(raw, out);
}

const credits = [
  "# 3D asset credits",
  "",
  "All assets are CC0 (public domain) from Poly Haven: https://polyhaven.com/license",
  "",
  "## Models",
  ...MODELS.map((m) => `- ${m}: https://polyhaven.com/a/${m}`),
  "",
  "## Textures",
  ...Object.keys(TEXTURES).map((t) => `- ${t}: https://polyhaven.com/a/${t}`),
  "",
  "## Environment",
  `- ${HDRI}: https://polyhaven.com/a/${HDRI}`,
  "",
];

for (const id of MODELS) {
  console.log(`model ${id}`);
  await model(id);
}
for (const [id, maps] of Object.entries(TEXTURES)) {
  console.log(`texture ${id}`);
  await texture(id, maps);
}
console.log(`hdri ${HDRI}`);
await hdri(HDRI);
await writeFile(join(OUT, "CREDITS.md"), credits.join("\n"));
console.log("done");
