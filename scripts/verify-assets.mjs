import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, "..", "public");

const FORBIDDEN_DOMAINS = [
  "framerusercontent.com",
  "fonts.gstatic.com",
  "events.framer.com",
  "api.framer.com",
  "framer.com/edit",
];

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const allFiles = walk(PUBLIC_DIR);
const textFiles = allFiles.filter((f) => /\.(html|mjs|js|css|json|webmanifest)$/i.test(f));

let errors = 0;
const referencedPaths = new Set();
const localAssetRegex = /["'`,\s(](\/(?:(?:images|assets|fonts|third-party-assets|sites)\/[^\s"'`<>(),\\]+|favicon[^\s"'`<>(),\\]*|apple-touch-icon[^\s"'`<>(),\\]*|android-chrome-[^\s"'`<>(),\\]*|site\.webmanifest))/g;

for (const file of textFiles) {
  const rel = path.relative(PUBLIC_DIR, file);
  const content = fs.readFileSync(file, "utf8");

  for (const domain of FORBIDDEN_DOMAINS) {
    // Allow intentional runtime decoder regex in shared-lib that transforms binary .framercms strings
    if (rel.includes("shared-lib.") && domain === "framerusercontent.com") {
      const stripped = content
        .replace("framerusercontent.com/images/", "")
        .replace("framerusercontent\\.com\\/images\\/", "");
      if (stripped.includes(domain)) {
        console.error(`[FAIL] Forbidden external domain '${domain}' found in ${rel}`);
        errors++;
      }
      continue;
    }
    if (content.includes(domain)) {
      console.error(`[FAIL] Forbidden external domain '${domain}' found in ${rel}`);
      errors++;
    }
  }

  // Check forbidden CMS-scanner target paths
  if (content.includes("/wp-content/") || content.includes("/wp-includes/")) {
    console.error(`[FAIL] CMS scanner path found in ${rel}`);
    errors++;
  }

  let m;
  while ((m = localAssetRegex.exec(content)) !== null) {
    const rawRef = m[1].replace(/&amp;/g, "&");
    const cleanPathname = rawRef.split("?")[0].split("#")[0];
    if (cleanPathname.includes("${")) continue;
    if (cleanPathname.endsWith("/")) continue;
    referencedPaths.add(cleanPathname);
  }
}

for (const assetPath of [...referencedPaths].sort()) {
  const diskPath = path.join(PUBLIC_DIR, assetPath);
  if (!fs.existsSync(diskPath)) {
    console.error(`[FAIL] Missing referenced asset in public/: ${assetPath}`);
    errors++;
    continue;
  }
  const stat = fs.statSync(diskPath);
  if (!stat.isFile() || stat.size === 0) {
    console.error(`[FAIL] Empty or non-file asset in public/: ${assetPath}`);
    errors++;
  }
}

console.log(`Audited ${textFiles.length} text bundles/pages and ${referencedPaths.size} unique local asset references.`);

if (errors > 0) {
  console.error(`Asset verification FAILED with ${errors} error(s).`);
  process.exit(1);
} else {
  console.log("SUCCESS: All static assets exist, are non-empty, and zero external CDN asset leaks remain.");
}

