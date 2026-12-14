export const courseTagline =
  "Design, build, deploy, and harden one production-grade AI assistant for patient access at a fictional regional health cluster.";

export const courseStats = [
  { label: "Duration", value: "4 weeks" },
  { label: "Hands-on days", value: "20 days" },
  { label: "Format", value: "Self-paced" },
  { label: "Prerequisite", value: "Python basics" },
] as const;

export const learningOutcomes = [
  {
    title: "Ship a working assistant",
    detail: "Go from blank folder to a deployed service with real integrations, not slide-deck architecture.",
  },
  {
    title: "Think like forward deployed engineering",
    detail: "Interview stakeholders, steer models, run checks, and document decisions the way you would on a customer site.",
  },
  {
    title: "Harden for enterprise",
    detail: "Authentication, observability, evaluation, security review, and an ops plan you can defend in a room.",
  },
] as const;

export const howItWorks = [
  {
    step: "01",
    title: "Work through the day",
    detail: "Each day mixes reading, prediction, interviews, coding, and reflection in a fixed sequence.",
  },
  {
    step: "02",
    title: "Pass the checks",
    detail: "Automated checks validate your work folder. Fix what fails before you move on—same bar as the live program.",
  },
  {
    step: "03",
    title: "Unlock what’s next",
    detail: "The next day opens only when today’s checks pass. Weeks build on each other; skipping breaks the story.",
  },
] as const;