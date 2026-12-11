import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
async function main() {
  const original =
    process.argv[2] || path.join(root, "../drsiddhartha/6C1A0132.jpg");
  const meta = await sharp(original).metadata();
  console.log({ width: meta.width, height: meta.height });
  await sharp(original)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile(path.join(root, "public/images/doctor/dr-siddhartha.webp"));
  await sharp(original)
    .extract({ left: 2530, top: 450, width: 2500, height: 3390 })
    .resize(1100)
    .webp({ quality: 90 })
    .toFile(path.join(root, "public/images/doctor/portrait.webp"));
  const drawings = {
    "head-neck-surgery":
      '<path d="M218 266v-37c-24-10-41-30-41-61v-35c0-40 25-64 60-64s62 24 62 61v22l17 26-20 7v25c0 12-8 19-21 19h-11v37M180 283c5-23 22-37 38-42m45 0c25 6 46 20 51 42"/><path d="M222 111c14-8 30-8 43 0m-42 44h13m33 0h11m-42 41c11 6 22 6 31 0"/>',
    "hand-microvascular-surgery":
      '<path d="M192 282l-6-39-35-55c-9-16 6-28 18-16l20 24-4-84c-1-18 23-19 24-2l3 55-1-77c0-18 24-18 24 0l2 74 5-65c1-17 23-16 23 1l-2 68 7-42c3-17 25-13 23 4l-7 85c-2 24-12 42-29 54l-1 15"/><path d="M216 250c-1-20 6-40 26-49m-46 23l23 2"/><circle cx="242" cy="200" r="15"/>',
    "burn-reconstruction":
      '<path d="M198 277v-54l-20-42c-9-20 9-34 21-16l15 22v-69c0-16 22-17 23 0l2 53 11-20c10-17 30-8 23 10l-18 47v69"/><path d="M200 204c12-7 26-7 39 0m-40 21c15-8 28-8 41 0m-38 20c13-6 24-6 36 0M275 86c0 17-14 24-14 39a22 22 0 0044 0c0-14-18-21-17-39-4 8-6 15-5 21"/>',
    "diabetic-foot":
      '<path d="M215 78v93c0 17-9 34-16 47-11 19-7 40 7 47 13 7 26 4 37-3l42-24c18-10 16-30 3-31-9-1-16 3-23 6l-19 5c6-19 8-33 8-49V78"/><path d="M208 239c11-11 20-14 33-14m21 5l14-8"/><circle cx="208" cy="235" r="24"/><path d="M290 120h34m-17-17v34"/>',
    "lower-limb-reconstruction":
      '<path d="M207 66l-8 92c0 16 12 27 13 42l-4 66c-2 12 5 19 15 19h60c11 0 13-14 1-18l-38-16 10-63c2-11 0-25-3-34l-6-88"/><circle cx="229" cy="176" r="28"/><path d="M214 176h30m-15-15v30M177 234l-14 15m102-104l15-13"/>',
    "general-plastic-surgery":
      '<path d="M164 150l51-44c11-8 21-9 32-2l38 26c14 8 3 26-9 19l-27-14-49 55m-36-40l-24 28 52 61 26-24"/><path d="M199 191l39 35c11 10 25-4 16-14l-27-24m27 24c11 11 27-3 17-14l-25-24m25 24c11 10 25-4 16-15l-26-27m26 27c13 8 23-6 13-16l-28-27M195 234l20 15c12 10 24-2 17-13"/>',
    "pediatric-plastic-surgery":
      '<circle cx="239" cy="125" r="39"/><path d="M211 122h3m48 0h3m-37 18c8 7 17 7 24 0M204 175c-16 9-27 23-27 45v45h124v-45c0-22-11-36-27-45m-69 90v-39m69 39v-39M224 87c1-12 15-17 22-7"/><path d="M153 106c-16-20-40 4-23 19l23 20 24-20c17-15-7-39-24-19"/>',
    "breast-surgery":
      '<path d="M204 74l-6 34-26 19-13 76c-5 29 12 47 23 80m92-209l6 34 26 19 13 76c5 29-12 47-23 80M199 109c13 13 24 18 40 18s28-5 40-18M180 172c15 8 27 10 41 0m36 0c15 8 27 10 41 0M183 216c15 12 29 12 42 0m28 0c15 12 29 12 42 0"/><path d="M236 240v25m-10-14h20"/>',
    "aesthetic-surgery":
      '<path d="M225 273v-41c-29-12-48-35-48-70v-27c0-39 25-64 62-64s63 25 63 64v27c0 35-20 58-49 70v41M204 147h18m35 0h18m-39 7l-6 27h14m-24 21c12 8 25 8 37 0"/><path d="M166 86v30m-15-15h30m125 115v30m-15-15h30M208 119c8-4 16-4 23 0m19 0c8-4 16-4 23 0"/>',
  };
  for (const [slug, drawing] of Object.entries(drawings)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 340"><rect width="480" height="340" fill="#e9f2f1"/><circle cx="240" cy="172" r="130" fill="#dcecea"/><circle cx="240" cy="172" r="112" fill="none" stroke="#b7d6d2"/><g fill="none" stroke="#176B70" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${drawing}</g><path d="M48 285h48m-24-24v48" stroke="#b69a6b" stroke-width="2"/><circle cx="402" cy="55" r="5" fill="#b69a6b"/></svg>`;
    fs.writeFileSync(
      path.join(root, "public/images/services", slug + ".svg"),
      svg,
    );
  }
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
