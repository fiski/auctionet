// Bygger Firefox-versionen av tillägget till dist/firefox/.
// Kör: node build-firefox.mjs
// manifest.json (Chrome) är källan; här läggs bara Firefox-skillnaderna på.

import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = join(root, "dist", "firefox");

const files = [
  "background.js",
  "content.js",
  "popup.html",
  "popup.js",
  "styles.css",
  "auktionshus_sverige.json",
];

const manifest = JSON.parse(readFileSync(join(root, "manifest.json"), "utf8"));

// Firefox MV3 stöder inte service workers som bakgrund – använd en eventsida.
manifest.background = { scripts: ["background.js"] };

manifest.browser_specific_settings = {
  gecko: {
    id: "auctionet-avstand@auctionet-extension",
    strict_min_version: "128.0",
    // Krävs av addons.mozilla.org: tillägget skickar ingen data någonstans.
    data_collection_permissions: { required: ["none"] },
  },
};

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
for (const file of files) cpSync(join(root, file), join(outDir, file));
writeFileSync(join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

console.log(`✅ Firefox-version byggd i ${outDir}`);
