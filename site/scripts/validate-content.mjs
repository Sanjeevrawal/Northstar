import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const blogDir = path.join(root, "src/content/blog");
const siteDir = path.join(root, "src");

const bannedPatterns = [
  /#1\s+habit/i,
  /best\s+habit\s+tracker/i,
  /millions\s+of\s+users/i,
  /millions\s+downloaded/i,
  /guaranteed/i,
  /cures?\s+(depression|anxiety|adhd|addiction|insomnia)/i,
  /therapy\s+replacement/i,
  /clinically\s+proven/i,
  /doctor\s+recommended/i,
  /therapist\s+approved/i,
  /zero\s+data\s+collection/i,
  /no\s+tracking\s+ever/i
];

const requiredFrontmatter = [
  "title",
  "description",
  "date",
  "category",
  "primaryKeyword",
  "persona",
  "excerpt"
];

async function listFiles(dir, ext, files = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await listFiles(full, ext, files);
    } else if (full.endsWith(ext)) {
      files.push(full);
    }
  }
  return files;
}

function frontmatterBlock(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  return match ? match[1] : "";
}

let failures = [];

const blogFiles = await listFiles(blogDir, ".md");
if (blogFiles.length < 30) {
  failures.push(`Expected at least 30 blog posts, found ${blogFiles.length}.`);
}

for (const file of blogFiles) {
  const text = await readFile(file, "utf8");
  const fm = frontmatterBlock(text);

  for (const key of requiredFrontmatter) {
    if (!new RegExp(`^${key}:`, "m").test(fm)) {
      failures.push(`${path.relative(root, file)} is missing frontmatter key ${key}.`);
    }
  }

  for (const pattern of bannedPatterns) {
    if (pattern.test(text)) {
      failures.push(`${path.relative(root, file)} contains banned claim pattern ${pattern}.`);
    }
  }
}

const sourceFiles = await listFiles(siteDir, ".astro");
sourceFiles.push(...(await listFiles(siteDir, ".ts")));
sourceFiles.push(...blogFiles);

for (const file of sourceFiles) {
  const text = await readFile(file, "utf8");
  if (/[^\x00-\x7F]/.test(text)) {
    failures.push(`${path.relative(root, file)} contains non-ASCII characters.`);
  }
}

const assetChecks = [
  "public/assets/logos/northstar-app-icon.webp",
  "public/assets/logos/northstar-wordmark.png",
  "public/assets/screenshots/1.webp",
  "public/assets/screenshots/8.webp"
];

for (const asset of assetChecks) {
  try {
    await stat(path.join(root, asset));
  } catch {
    failures.push(`Missing required asset: ${asset}`);
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`Validated ${blogFiles.length} blog posts and ${sourceFiles.length} source files.`);
