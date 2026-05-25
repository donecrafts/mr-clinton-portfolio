import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const assetsDir = path.join(root, "public", "assets");
const sectionsOut = path.join(root, "src", "data", "portfolio-sections.ts");
const itemsOut = path.join(root, "src", "data", "portfolio-items.ts");

/** Folders used for site UI only — not shown in portfolio gallery */
const SKIP_FOLDERS = new Set(["about", "hero", "backgrounds", "testimonials"]);

/** Folder slug → display title */
const SECTION_LABELS = {
  "brand-identity-design": "Brand Identity Design",
  "canva-tmplate": "Canva Templates",
  "degital-marketin-design": "Digital Marketing Design",
  "juice-design": "Juice Design",
  "menu-design": "Menu Design",
  "mural-design": "Mural Design",
  portfolio: "Featured Portfolio",
  "power-point-design": "PowerPoint Design",
  "presentation-design": "Presentation Design",
  "product-desing": "Product Design",
  "social-medial-material": "Social Media Materials",
  "stained-glass-design": "Stained Glass Design",
};

function escape(str) {
  return str
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\r/g, "\\r")
    .replace(/\n/g, "\\n");
}

function titleFromFilename(filename) {
  const base = path.basename(filename).replace(/\.[^.]+$/, "");
  const cleaned = base
    .replace(/^#+\s*/, "")
    .replace(/[_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned || cleaned.length < 3) return "Creative Design Project";
  return cleaned.length > 72 ? `${cleaned.slice(0, 69)}…` : cleaned;
}

function labelForFolder(folder) {
  if (SECTION_LABELS[folder]) return SECTION_LABELS[folder];
  return folder
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function walkImages(dir, base = "") {
  const results = [];
  if (!fs.existsSync(dir)) return results;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...walkImages(path.join(dir, entry.name), rel));
    } else if (/\.(jpe?g|png|webp|gif)$/i.test(entry.name)) {
      results.push(rel.replace(/\\/g, "/"));
    }
  }
  return results;
}

const sectionDirs = fs
  .readdirSync(assetsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !SKIP_FOLDERS.has(d.name))
  .map((d) => d.name)
  .sort((a, b) => a.localeCompare(b));

let globalId = 0;
const sections = [];

for (const folder of sectionDirs) {
  const folderPath = path.join(assetsDir, folder);
  const files = walkImages(folderPath, folder).sort((a, b) => a.localeCompare(b));

  if (files.length === 0) continue;

  const title = labelForFolder(folder);
  const items = files.map((relPath) => {
    globalId += 1;
    const fileName = path.basename(relPath);
    return {
      id: `pf-${String(globalId).padStart(3, "0")}`,
      title: titleFromFilename(fileName),
      category: title,
      sectionId: folder,
      description: `Premium ${title.toLowerCase()} crafted for modern brands.`,
      relPath,
    };
  });

  sections.push({ id: folder, title, items });
}

function writeItem(item, lines) {
  lines.push(`  {`);
  lines.push(`    id: "${item.id}",`);
  lines.push(`    title: "${escape(item.title)}",`);
  lines.push(`    category: "${escape(item.category)}",`);
  lines.push(`    sectionId: "${escape(item.sectionId)}",`);
  lines.push(`    description: "${escape(item.description)}",`);
  lines.push(`    image: assets.asset("${escape(item.relPath)}"),`);
  lines.push(
    `    fallbackImage: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",`
  );
  lines.push(
    `    caseStudy: "Strategic visual design aligned with brand goals and audience engagement.",`
  );
  lines.push(`  },`);
}

// portfolio-sections.ts
const sectionLines = [
  `import { assets } from "@/lib/assets";`,
  `import type { PortfolioItem, PortfolioSection } from "./portfolio";`,
  ``,
  `/** Auto-generated from public/assets/ subfolders — ${sections.length} sections, ${globalId} items */`,
  `export const portfolioSections: PortfolioSection[] = [`,
];

for (const section of sections) {
  sectionLines.push(`  {`);
  sectionLines.push(`    id: "${escape(section.id)}",`);
  sectionLines.push(`    title: "${escape(section.title)}",`);
  sectionLines.push(`    items: [`);
  for (const item of section.items) writeItem(item, sectionLines);
  sectionLines.push(`    ],`);
  sectionLines.push(`  },`);
}

sectionLines.push(`];`);
sectionLines.push(``);
sectionLines.push(`export const portfolioSectionNav = portfolioSections.map((s) => ({`);
sectionLines.push(`  id: s.id,`);
sectionLines.push(`  title: s.title,`);
sectionLines.push(`  count: s.items.length,`);
sectionLines.push(`  previewImage: s.items[0]?.image ?? "",`);
sectionLines.push(`  previewFallback: s.items[0]?.fallbackImage,`);
sectionLines.push(`}));`);
sectionLines.push(``);

fs.writeFileSync(sectionsOut, sectionLines.join("\n"), "utf8");

// portfolio-items.ts (flat list for compatibility)
const flatItems = sections.flatMap((s) => s.items);
const itemLines = [
  `import { assets } from "@/lib/assets";`,
  `import type { PortfolioItem } from "./portfolio";`,
  ``,
  `/** Flat list — ${flatItems.length} items from all sections */`,
  `export const portfolioItems: PortfolioItem[] = [`,
];
for (const item of flatItems) writeItem(item, itemLines);
itemLines.push(`];`);
itemLines.push(``);

fs.writeFileSync(itemsOut, itemLines.join("\n"), "utf8");

console.log(`Wrote ${sections.length} sections (${globalId} items)`);
for (const s of sections) {
  console.log(`  • ${s.title}: ${s.items.length}`);
}
