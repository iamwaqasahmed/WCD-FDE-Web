import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { topicMenuLabel, topicPath, type TopicPage } from "@/content/topics";

export function TopicPager({
  previous,
  next,
  related,
}: {
  previous: TopicPage | null;
  next: TopicPage | null;
  related: TopicPage[];
}) {
  return (
    <div className="mt-12 border-t border-line pt-5">
      {related.length > 0 ? (
        <div className="mb-5">
          <p className="text-sm font-semibold text-ink">Related topics</p>
          <ul className="mt-2 grid gap-1">
            {related.map((topic) => (
              <li key={topic.slug}>
                <Link href={topicPath(topic.slug)} className="text-sm font-semibold text-pine hover:underline">
                  {topicMenuLabel(topic)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        {previous ? (
          <ButtonLink href={topicPath(previous.slug)} variant="quiet">
            Previous: {topicMenuLabel(previous)}
          </ButtonLink>
        ) : (
          <ButtonLink href="/topics" variant="quiet">
            Topics
          </ButtonLink>
        )}
        {next ? (
          <ButtonLink href={topicPath(next.slug)}>{`Next: ${topicMenuLabel(next)}`}</ButtonLink>
        ) : (
          <ButtonLink href="/topics">Back to Topics</ButtonLink>
        )}
      </div>
    </div>
  );
}
