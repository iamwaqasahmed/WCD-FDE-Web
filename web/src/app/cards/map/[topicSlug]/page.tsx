import { CardsTopic } from "@/components/cards/CardsTopic";

export default async function CardsTopicPage({ params }: { params: Promise<{ topicSlug: string }> }) {
  const { topicSlug } = await params;
  return <CardsTopic slug={topicSlug} />;
}
