export type BookMovement = {
  id: string;
  title: string;
  line: string;
  slugs: string[];
};

export const bookMovements: BookMovement[] = [
  {
    id: "arrive",
    title: "Arrive and earn access",
    line: "Hear the ask. Unpack the product sentence. Stop at the gate you are actually in.",
    slugs: ["w01-d01"],
  },
  {
    id: "measure",
    title: "Measure and choose",
    line: "A figure is a claim until a baseline prints it. Name the smallest approach that can work.",
    slugs: ["w01-d02"],
  },
  {
    id: "prove",
    title: "Prove a thin slice",
    line: "Build a path that stops for a person. Score the proof. Answer steering.",
    slugs: ["w01-d03", "w01-d04", "w01-d05"],
  },
  {
    id: "connect",
    title: "Connect and sign in",
    line: "Sign-in is not authorization. Feeds, clocks, and systems of record arrive next.",
    slugs: ["w02-d01", "w02-d02"],
  },
  {
    id: "deploy",
    title: "Test and deploy",
    line: "Tests that can fail. A named, probed, hashed service. A change the interface can keep.",
    slugs: ["w02-d03", "w02-d04", "w02-d05"],
  },
  {
    id: "honest",
    title: "Make data and models honest",
    line: "One person is not one row. Cite the document in force.",
    slugs: ["w03-d01", "w03-d02", "w03-d03"],
  },
  {
    id: "evaluate",
    title: "Evaluate and repair",
    line: "Name the failures the average hides. Change one thing. Write the brief.",
    slugs: ["w03-d04", "w03-d05"],
  },
  {
    id: "harden",
    title: "Harden, watch, survive failure",
    line: "Guard the tools. Reconstruct the incident. Survive a site failure and a real date.",
    slugs: ["w04-d01", "w04-d02", "w04-d03", "w04-d04"],
  },
  {
    id: "handover",
    title: "Hand over and propose",
    line: "Connect the remaining systems. Propose what the client can run.",
    slugs: ["w04-d05"],
  },
];

export const coreReadSections = [1, 5, 6, 8, 12, 15];
