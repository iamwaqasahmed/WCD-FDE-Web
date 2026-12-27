export const librarySampleSlugs = new Set(["t01", "catalog", "how-to-use"]);

export const bookSampleSlugs = new Set([
  "preface",
  "how-to-use",
  "competency-model",
  "engagement-lifecycle",
  "w01-d01",
]);

export function isLibrarySample(slug: string): boolean {
  return librarySampleSlugs.has(slug);
}

export function isBookSample(slug: string): boolean {
  return bookSampleSlugs.has(slug);
}
