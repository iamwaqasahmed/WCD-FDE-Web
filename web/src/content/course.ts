import type { CourseModule } from "./types";

export const modules: CourseModule[] = [
  {
    number: 1,
    title: "Foundations",
    outcome: "A small working proof, a picture of the design, and a note that says why.",
    arc: "You meet the cluster as one person, choose how to work, and leave a proof steering can score.",
  },
  {
    number: 2,
    title: "Enterprise integration",
    outcome: "The assistant signed in, and deployed on the private cloud.",
    arc: "The assistant signs in, carries the cluster's events, and takes an address on the private cloud.",
  },
  {
    number: 3,
    title: "Data and evaluation",
    outcome: "Models fitted to the cluster, answers from the cluster's documents, and an evaluation.",
    arc: "You fit the assistant to the cluster's records, make it cite what a person may see, and measure one change.",
  },
  {
    number: 4,
    title: "Security and operations",
    outcome: "Security, monitoring, a design that can take a surge, and a plan for running it.",
    arc: "You hold the assistant through attack, incident, surge, and a dead site, then leave a plan to run it.",
  },
];
