// Writes src/content/image-sizes.generated.json: { "/figures/…png": [width, height] }.
// <Figure> / <SignFigure> use it to set intrinsic dimensions, so lazily loaded
// images reserve their space and anchors / scroll restoration stay accurate.
// Run after adding or re-cropping anything under public/figures:
//   bun scripts/build_image_sizes.mjs
import { readdirSync, openSync, readSync, closeSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..", "public");
const sizes = {};

for (const rel of readdirSync(join(ROOT, "figures"), { recursive: true }).sort()) {
  if (!rel.endsWith(".png")) continue;
  const fd = openSync(join(ROOT, "figures", rel));
  const header = Buffer.alloc(24);
  readSync(fd, header, 0, 24, 0);
  closeSync(fd);
  // PNG IHDR: width and height are big-endian uint32 at bytes 16 and 20.
  sizes[`/figures/${rel}`] = [header.readUInt32BE(16), header.readUInt32BE(20)];
}

writeFileSync(
  join(ROOT, "..", "src", "content", "image-sizes.generated.json"),
  JSON.stringify(sizes, null, 1) + "\n",
);
console.log(`${Object.keys(sizes).length} images`);
