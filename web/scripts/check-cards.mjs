import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "content", "cards", "topics");
const expected = [
  ...Array.from({ length: 69 }, (_, index) => `t${String(index + 1).padStart(2, "0")}`),
  "p01",
  "p02",
  "p03",
  "p04",
  "c01",
  "c02",
  "c03",
  "c04",
  "c05",
  "c06",
];

const clusters = {
  profession: ["t01", "t02", "t03", "t04"],
  engineering: ["t05", "t06", "t07", "t08", "t09", "t10", "t11", "t12"],
  discovery: ["t13", "t14", "t15", "t16", "t17", "t18"],
  data: ["t19", "t20", "t21", "t22", "t23", "t24", "t25"],
  approach: ["t26", "t27", "t28", "t29", "t30", "t31"],
  ai: ["t32", "t33", "t34", "t35", "t36", "t37", "t38", "t65", "t66", "t67"],
  integration: ["t39", "t40", "t41", "t42", "t43", "t68"],
  quality: ["t44", "t45", "t46", "t47"],
  operations: ["t48", "t49", "t50", "t51", "t52"],
  security: ["t53", "t54", "t55", "t56", "t57"],
  delivery: ["t58", "t59", "t60", "t61", "t62", "t63", "t64", "t69"],
  prep: ["p01", "p02", "p03", "p04"],
  context: ["c01", "c02", "c03", "c04", "c05", "c06"],
};

const helperTypes = {
  recallCard: "recall",
  vignetteCard: "vignette",
  gateCard: "go_pause_refuse",
  huntCard: "spot_weak_work",
  sequenceCard: "sequence",
  matchCard: "match",
};

const errors = [];
const ids = new Set();
const clusterTypes = Object.fromEntries(Object.keys(clusters).map((key) => [key, new Set()]));
let matchCount = 0;

const files = new Set(readdirSync(root).filter((name) => name.endsWith(".ts") && name !== "index.ts"));

for (const slug of expected) {
  const file = `${slug}.ts`;
  if (!files.has(file)) {
    errors.push(`Missing topic file ${file}`);
    continue;
  }
  const text = readFileSync(join(root, file), "utf8");
  const calls = [...text.matchAll(/\b(recallCard|vignetteCard|gateCard|huntCard|sequenceCard|matchCard)\s*\(/g)];
  if (calls.length !== 4) errors.push(`${file} has ${calls.length} cards, expected 4`);
  if (/Fixture prompt|Real judgment cards are not written yet|Fixture choice/i.test(text)) {
    errors.push(`${file} still contains fixture placeholder copy`);
  }
  if (/chk-|gold answer|lab command/i.test(text)) errors.push(`${file} may leak a check string or lab command`);
  if (/\bAl-Waha\b/.test(text) && /answer|gold|wait figure|F1/i.test(text)) {
    errors.push(`${file} may leak an Al-Waha answer`);
  }
  if (slug.startsWith("c") && !/not legal advice/i.test(text)) {
    errors.push(`${file} is missing the not-legal-advice line`);
  }
  if (clusters.security.includes(slug) && /jailbreak payload|bypass recipe|obfuscat/i.test(text)) {
    errors.push(`${file} may teach a bypass`);
  }
  if (slug === "c04" && /you should (triage|diagnose|prescribe)|give (a |the )?diagnosis|recommend (a |the )?treatment/i.test(text)) {
    errors.push(`${file} may give care advice`);
  }
  if (!/teach:\s*\{/.test(text) || !/\bdo:/.test(text) || !/refuse:/.test(text) || !/evidence:/.test(text) || !/weak:/.test(text)) {
    errors.push(`${file} is missing a teaching block`);
  }
  const cardIds = [...text.matchAll(/cardId:\s*"([^"]+)"/g)].map((match) => match[1]);
  if (cardIds.length !== 4) errors.push(`${file} has ${cardIds.length} card ids, expected 4`);
  for (const id of cardIds) {
    if (ids.has(id)) errors.push(`Duplicate card id ${id}`);
    ids.add(id);
  }
  const types = calls.map((match) => helperTypes[match[1]]);
  if (!types.includes("vignette") && !types.includes("recall")) {
    errors.push(`${file} needs a vignette or recall of the decision`);
  }
  if (types.every((type) => type === "vignette")) errors.push(`${file} needs at least one card that is not a vignette`);
  const cluster = Object.entries(clusters).find(([, slugs]) => slugs.includes(slug))?.[0];
  if (cluster) {
    for (const type of types) clusterTypes[cluster].add(type);
  }
  matchCount += types.filter((type) => type === "match").length;
}

for (const [cluster, types] of Object.entries(clusterTypes)) {
  if ([...types].filter((type) => type === "go_pause_refuse").length < 1 && countType(cluster, "go_pause_refuse") < 2) {
    // counted below
  }
  const counts = countCluster(cluster);
  if (counts.go_pause_refuse < 2) errors.push(`${cluster} needs at least 2 field-call cards`);
  if (counts.spot_weak_work < 2) errors.push(`${cluster} needs at least 2 hunt cards`);
  if (counts.match < 1) errors.push(`${cluster} needs at least 1 match card`);
  if (counts.sequence < 1) errors.push(`${cluster} needs at least 1 sequence card`);
  if (counts.recall < 1) errors.push(`${cluster} needs at least 1 recall card`);
}

if (matchCount < 6) errors.push(`Catalog needs at least 6 match cards, found ${matchCount}`);

function countCluster(cluster) {
  const counts = { recall: 0, vignette: 0, go_pause_refuse: 0, spot_weak_work: 0, sequence: 0, match: 0 };
  for (const slug of clusters[cluster]) {
    const path = join(root, `${slug}.ts`);
    try {
      const text = readFileSync(path, "utf8");
      for (const [helper, type] of Object.entries(helperTypes)) {
        counts[type] += [...text.matchAll(new RegExp(`\\b${helper}\\s*\\(`, "g"))].length;
      }
    } catch {
      // missing file already reported
    }
  }
  return counts;
}

function countType(cluster, type) {
  return countCluster(cluster)[type];
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`Cards catalog is ready: ${expected.length} topics, ${ids.size} cards.`);
