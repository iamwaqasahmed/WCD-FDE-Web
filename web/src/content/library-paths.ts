export type LibraryPath = {
  id: string;
  title: string;
  line: string;
  slugs: string[];
};

export const libraryPaths: LibraryPath[] = [
  {
    id: "new",
    title: "New to FDE",
    line: "The profession, nearby roles, the lifecycle, and outcome metrics.",
    slugs: ["t01", "t02", "t03", "t04"],
  },
  {
    id: "discovery",
    title: "Discovery and scoping",
    line: "Interviews, workflow maps, framing, baselines, scope, and stakeholders.",
    slugs: ["t13", "t14", "t15", "t16", "t17", "t18"],
  },
  {
    id: "ai",
    title: "Applied AI",
    line: "Approach families, prompting, retrieval, tools, and evaluation.",
    slugs: ["t26", "t29", "t30", "t31", "t32", "t35", "t45"],
  },
  {
    id: "production",
    title: "Production, security, and handover",
    line: "Deploy, watch, survive failure, guard data, and leave the client able to run the system.",
    slugs: ["t48", "t49", "t50", "t52", "t53", "t54", "t63"],
  },
  {
    id: "public",
    title: "Public-sector context",
    line: "Background for government work. Not legal advice.",
    slugs: ["c01", "c02", "c03", "c05", "c06"],
  },
];

export const topicSkimSections = [
  { n: 1, label: "The decision" },
  { n: 6, label: "Decision rules" },
  { n: 11, label: "Failure modes" },
  { n: 12, label: "Field checklist" },
  { n: 13, label: "Artifact" },
];
