/**
 * Upload des vidéos de démo vers Cloudinary (API signée, sans dépendance).
 *
 * Pré-requis : un compte Cloudinary (gratuit) et ses identifiants.
 *   - Cloud name, API Key, API Secret  →  Console Cloudinary > Settings > Access keys
 *
 * Utilisation :
 *   CLOUDINARY_CLOUD_NAME=xxx \
 *   CLOUDINARY_API_KEY=xxx \
 *   CLOUDINARY_API_SECRET=xxx \
 *   node scripts/upload-cloudinary.mjs
 *
 * Le script affiche ensuite les URLs à coller dans src/data/content.ts
 * (champs `src` et `poster` de `demoVideos`).
 */
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const CLOUD = process.env.CLOUDINARY_CLOUD_NAME;
const KEY = process.env.CLOUDINARY_API_KEY;
const SECRET = process.env.CLOUDINARY_API_SECRET;
const FOLDER = process.env.CLOUDINARY_FOLDER || "portfolio-demos";

if (!CLOUD || !KEY || !SECRET) {
  console.error(
    "❌ Variables manquantes. Lancez :\n" +
      "   CLOUDINARY_CLOUD_NAME=xxx CLOUDINARY_API_KEY=xxx CLOUDINARY_API_SECRET=xxx node scripts/upload-cloudinary.mjs\n" +
      "(Cloud name / API Key / API Secret se trouvent dans la console Cloudinary → Settings → Access keys.)",
  );
  process.exit(1);
}

const FILES = [
  { local: "public/videos/plateforme.mp4", publicId: "plateforme", type: "video" },
  { local: "public/videos/eduassistant.mp4", publicId: "eduassistant", type: "video" },
  { local: "public/videos/mllab.mp4", publicId: "mllab", type: "video" },
  { local: "public/videos/plateforme.jpg", publicId: "plateforme-poster", type: "image" },
  { local: "public/videos/eduassistant.jpg", publicId: "eduassistant-poster", type: "image" },
  { local: "public/videos/mllab.jpg", publicId: "mllab-poster", type: "image" },
];

async function upload({ local, publicId, type }) {
  const timestamp = Math.floor(Date.now() / 1000);
  const public_id = `${FOLDER}/${publicId}`;

  // Signature Cloudinary : paramètres triés (clé=valeur, joints par &) + api_secret, en SHA-1.
  const params = { public_id, timestamp: String(timestamp) };
  const toSign =
    Object.keys(params)
      .sort()
      .map((k) => `${k}=${params[k]}`)
      .join("&") + SECRET;
  const signature = createHash("sha1").update(toSign).digest("hex");

  const form = new FormData();
  const buf = await readFile(path.resolve(ROOT, local));
  form.append("file", new Blob([buf]), path.basename(local));
  form.append("api_key", KEY);
  form.append("timestamp", String(timestamp));
  form.append("signature", signature);
  form.append("public_id", public_id);
  form.append("resource_type", type);

  const url = `https://api.cloudinary.com/v1_1/${CLOUD}/${type}/upload`;
  const res = await fetch(url, { method: "POST", body: form });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(`Upload "${local}" échoué : ${json?.error?.message ?? res.statusText}`);
  }
  return { local, secure_url: json.secure_url };
}

const results = [];
for (const f of FILES) {
  try {
    const r = await upload(f);
    results.push(r);
    console.log(`✅ ${r.local}\n   → ${r.secure_url}`);
  } catch (e) {
    console.error(`❌ ${e.message}`);
  }
}

console.log("\n--- À coller dans src/data/content.ts (demoVideos) ---");
const video = (name) => results.find((r) => r.local.endsWith(`${name}.mp4`))?.secure_url;
const poster = (name) => results.find((r) => r.local.endsWith(`${name}.jpg`))?.secure_url;
for (const name of ["plateforme", "eduassistant", "mllab"]) {
  console.log(`\n// ${name}`);
  console.log(`src:    "${video(name) ?? "À_REMPLIR"}",`);
  console.log(`poster: "${poster(name) ?? "À_REMPLIR"}",`);
}
