export type StoryMovement = {
  slug: string;
  folder: string;
  title: string;
  line: string;
};

export const storyTitle = "Live Before Ramadan";
export const storySubtitle = "One forward deployed engineer, from the first sentence to the last handover.";
export const storyStartSlug = "the-sentence-on-the-slide";

export const storyMovements: StoryMovement[] = [
  {
    slug: "the-sentence-on-the-slide",
    folder: "01-the-sentence-on-the-slide",
    title: "The sentence on the slide",
    line: "A product name arrives already written. The first work is to hear it as a claim.",
  },
  {
    slug: "the-floor-has-other-nouns",
    folder: "02-the-floor-has-other-nouns",
    title: "The floor has other nouns",
    line: "The sponsor said front desk. The floor said returned, laterality, abandon.",
  },
  {
    slug: "two-clocks",
    folder: "03-two-clocks",
    title: "Two clocks",
    line: "Two sincere numbers. Two different starts. The patient waited in the gap.",
  },
  {
    slug: "the-smallest-thing-that-can-work",
    folder: "04-the-smallest-thing-that-can-work",
    title: "The smallest thing that can work",
    line: "Four verbs. Three measured problems. A language model is a later candidate.",
  },
  {
    slug: "a-path-that-stops-for-a-person",
    folder: "05-a-path-that-stops-for-a-person",
    title: "A path that stops for a person",
    line: "The proof fetches a status. Emergency wording leaves the machine.",
  },
  {
    slug: "sign-in-is-not-permission",
    folder: "06-sign-in-is-not-permission",
    title: "Sign-in is not permission",
    line: "A successful login opens a letter it should never have opened.",
  },
  {
    slug: "a-named-service",
    folder: "07-a-named-service",
    title: "A named service",
    line: "A test that can fail. A private-cloud URL. A live slot the file cannot confirm.",
  },
  {
    slug: "one-person-is-not-one-row",
    folder: "08-one-person-is-not-one-row",
    title: "One person is not one row",
    line: "A reminder went to a brother. Hours change. An adapter does not beat the baseline.",
  },
  {
    slug: "the-average-that-hid-the-break",
    folder: "09-the-average-that-hid-the-break",
    title: "The average that hid the break",
    line: "The headline score would have passed. The Layali slice would not.",
  },
  {
    slug: "the-morning-the-site-went-dark",
    folder: "10-the-morning-the-site-went-dark",
    title: "The morning the site went dark",
    line: "A paste is a copy. A partner timeout is not a site failure.",
  },
  {
    slug: "what-nour-can-run-without-her",
    folder: "11-what-nour-can-run-without-her",
    title: "What Nour can run without her",
    line: "An empty screen pop. A Monday list. A chair that cannot stay empty.",
  },
  {
    slug: "what-goes-home",
    folder: "12-what-goes-home",
    title: "What goes home",
    line: "Maha runs Monday. Meridian keeps a pattern, or the engagement was services.",
  },
];

export function findMovement(slug: string): StoryMovement | undefined {
  return storyMovements.find((movement) => movement.slug === slug);
}

export function storyPath(slug?: string): string {
  return slug ? `/story/${slug}` : "/story";
}

export function neighborMovements(slug: string): {
  previous: StoryMovement | null;
  next: StoryMovement | null;
} {
  const index = storyMovements.findIndex((movement) => movement.slug === slug);
  return {
    previous: index > 0 ? storyMovements[index - 1] : null,
    next: index >= 0 && index < storyMovements.length - 1 ? storyMovements[index + 1] : null,
  };
}
