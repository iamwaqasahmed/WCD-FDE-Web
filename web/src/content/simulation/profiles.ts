import type { FactTableData } from "./table";

export const profileTable: FactTableData = {
  caption: "World profiles the generator can build",
  columns: [
    { key: "name", label: "Profile" },
    { key: "seed", label: "Seed" },
    { key: "scale", label: "Scale" },
    { key: "use", label: "What it is for" },
  ],
  rows: [
    {
      name: "practice",
      seed: "20270110",
      scale: "60,000 people",
      use: "The published packs and every check this site runs",
    },
    {
      name: "small",
      seed: "11",
      scale: "3,000 people",
      use: "Generator tests, a laptop fallback, and a future prep course",
    },
    {
      name: "team-1 … team-5",
      seed: "50101, 50202, 50303, 50404, 50505",
      scale: "60,000 people each",
      use: "One world per classroom team. Packs stay under build/, not under data/",
    },
    {
      name: "personal",
      seed: "Hash of ALWAHA_PARTICIPANT",
      scale: "600 people",
      use: "The individual lab. Loaded only when that variable is set",
    },
    {
      name: "assessment",
      seed: "ALWAHA_ASSESSMENT_SEED",
      scale: "60,000 people",
      use: "Held out. Dates shift by one to twenty-one days, and hospital display names change. Never written under data/",
    },
  ],
};
