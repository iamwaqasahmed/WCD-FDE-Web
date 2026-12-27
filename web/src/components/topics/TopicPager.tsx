import { ButtonLink } from "@/components/ui/Button";
import { topicMenuLabel, topicPath, type TopicPage } from "@/content/topics";

export function TopicPager({ previous, next }: { previous: TopicPage | null; next: TopicPage | null }) {
  return (
    <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
      {previous ? (
        <ButtonLink href={topicPath(previous.slug)} variant="quiet">
          Back
        </ButtonLink>
      ) : (
        <ButtonLink href="/topics" variant="quiet">
          The library
        </ButtonLink>
      )}
      {next ? (
        <ButtonLink href={topicPath(next.slug)}>Next: {topicMenuLabel(next)}</ButtonLink>
      ) : (
        <ButtonLink href="/course">The course</ButtonLink>
      )}
    </div>
  );
}
