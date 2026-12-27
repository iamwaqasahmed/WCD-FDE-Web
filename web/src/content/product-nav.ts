import { topicClusters } from "./topics";

export type TopicClusterNav = {
  id: string;
  cluster: (typeof topicClusters)[number] | "Prep" | "Context";
  label: string;
};

export const topicClusterNav: TopicClusterNav[] = [
  { id: "profession", cluster: "The profession", label: "Profession" },
  { id: "engineering", cluster: "Engineering foundations", label: "Engineering" },
  { id: "discovery", cluster: "Discovery, value, and scoping", label: "Discovery" },
  { id: "data", cluster: "Data foundations", label: "Data" },
  { id: "approach", cluster: "Choosing the approach", label: "Approach" },
  { id: "ai", cluster: "Applied AI systems", label: "Applied AI" },
  { id: "integration", cluster: "Enterprise integration", label: "Integration" },
  { id: "quality", cluster: "Quality and evaluation", label: "Quality" },
  { id: "operations", cluster: "Production operations", label: "Operations" },
  { id: "security", cluster: "Security, privacy, and governance", label: "Security" },
  { id: "delivery", cluster: "Delivery, communication, adoption, reuse", label: "Delivery" },
  { id: "prep", cluster: "Prep", label: "Prep" },
  { id: "context", cluster: "Context", label: "Context" },
];

export const storyNavShort: Record<string, string> = {
  "the-sentence-on-the-slide": "Sentence",
  "the-floor-has-other-nouns": "Floor",
  "two-clocks": "Clocks",
  "the-smallest-thing-that-can-work": "Slice",
  "a-path-that-stops-for-a-person": "Person",
  "sign-in-is-not-permission": "Permission",
  "a-named-service": "Service",
  "one-person-is-not-one-row": "Identity",
  "the-average-that-hid-the-break": "Average",
  "the-morning-the-site-went-dark": "Outage",
  "what-nour-can-run-without-her": "Nour",
  "what-goes-home": "Home",
};
