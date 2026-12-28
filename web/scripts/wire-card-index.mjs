import { readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "content", "cards", "topics");
const slugs = readdirSync(dir)
  .filter((name) => name.endsWith(".ts") && name !== "index.ts")
  .map((name) => name.replace(/\.ts$/, ""))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

const imports = slugs
  .map((slug) => {
    const text = readdirSync(dir).includes(`${slug}.ts`) ? "" : "";
    return `import { cards as ${slug}Cards } from "./${slug}";`;
  })
  .join("\n");
const spread = slugs.map((slug) => `  ...${slug}Cards,`).join("\n");
writeFileSync(
  join(dir, "index.ts"),
  `import type { CardFile } from "../types";\n${imports}\n\nexport const authoredCards: CardFile[] = [\n${spread}\n];\n`,
);
console.log(`Wired ${slugs.length} topic banks.`);
