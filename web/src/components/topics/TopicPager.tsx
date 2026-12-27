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
          <ul className="mt-2 flex flex-wrap gap-2">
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        {previous ? (
          <ButtonLink href={topicPath(previous.slug)} variant="quiet">
            Previous in catalog
          </ButtonLink>
        ) : (
          <ButtonLink href="/topics" variant="quiet">
            The library
          </ButtonLink>
        )}
        {next ? (
          <ButtonLink href={topicPath(next.slug)} variant="quiet">
            Next in catalog
          </ButtonLink>
        ) : (
          <ButtonLink href="/topics">Back to library</ButtonLink>
        )}
      </div>
    </div>
  );
}
