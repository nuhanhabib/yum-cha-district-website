// Downloads every dish photo into /public/images/dishes and rewrites
// data/dish-images.js to point at the local files.
//
//   npm run images
//
// Safe to run again: files that already exist are skipped.

import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { dishImages } from "../data/dish-images.js";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "images", "dishes");
const SIZE = 900; // px, square

const exists = (p) => access(p).then(() => true, () => false);

// Wix serves resized copies: <url>/v1/fill/w_900,h_900,.../<file>
function resizedUrl(url) {
  if (!url.includes("static.wixstatic.com")) return url;
  const file = url.split("/").pop();
  return `${url}/v1/fill/w_${SIZE},h_${SIZE},al_c,q_85,enc_jpg/${file.replace(/\.png$/, ".jpg")}`;
}

async function main() {
  await mkdir(outDir, { recursive: true });
  const local = {};
  let done = 0;
  let skipped = 0;
  const failed = [];

  for (const [slug, url] of Object.entries(dishImages)) {
    if (url.startsWith("/")) {
      local[slug] = url; // already local
      skipped++;
      continue;
    }
    const file = `${slug}.jpg`;
    const dest = path.join(outDir, file);
    local[slug] = `/images/dishes/${file}`;

    if (await exists(dest)) {
      skipped++;
      continue;
    }
    try {
      const res = await fetch(resizedUrl(url));
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await writeFile(dest, Buffer.from(await res.arrayBuffer()));
      done++;
      console.log(`✓ ${file}`);
    } catch (err) {
      failed.push(slug);
      local[slug] = url; // keep the remote url so nothing breaks
      console.log(`✗ ${slug} (${err.message})`);
    }
  }

  const body = [
    "// Dish photos, keyed by menu slug.",
    "// Run `npm run images` to download them into /public/images/dishes and switch these to local paths.",
    "",
    "export const dishImages = {",
    ...Object.entries(local).map(([k, v]) => `  "${k}": "${v}",`),
    "};",
    "",
  ].join("\n");
  await writeFile(path.join(root, "data", "dish-images.js"), body);

  console.log(`\nDownloaded ${done}, skipped ${skipped}, failed ${failed.length}`);
  if (failed.length) console.log("Failed:", failed.join(", "));
}

main();
