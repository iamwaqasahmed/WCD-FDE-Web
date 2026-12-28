export type PublicCard = {
  cardId: string;
  type: "recall" | "vignette" | "go_pause_refuse" | "spot_weak_work" | "sequence" | "match";
  topicSlug: string;
  clusterId: string;
  fixture: boolean;
  title: string;
  prompt: string;
  topicHref: string;
  teach?: { do: string; refuse: string; evidence: string; weak: string };
  packet?: { setting: string; facts: string[]; ask: string };
  choices?: { id: string; text: string }[];
  situation?: string;
  gates?: string[];
  artifact?: { kind: string; title: string; body: string };
  items?: { id: string; text: string }[];
  left?: { id: string; text: string }[];
  right?: { id: string; text: string }[];
};

export type RevealedCard = PublicCard & {
  explanation?: string;
  nearMiss?: string | null;
  answer?: string | null;
  correctChoiceId?: string | null;
  correct?: string | null;
  strongerMove?: string | null;
  correctOrder?: string[] | null;
  pairs?: { id: string; left: string; right: string }[] | null;
  why?: Record<string, string> | null;
  distractorNotes?: Record<string, string> | null;
  teach?: { do: string; refuse: string; evidence: string; weak: string };
};

export type SittingPayload = {
  session: {
    id: string;
    status: string;
    mode: string;
    score: number;
    combo: { count: number; tier: number; name: string; best: number; holdReady: boolean };
    attemptsDone: number;
    remaining: number;
    total: number;
    recap: Record<string, unknown>;
  } | null;
  current: {
    position: number;
    reason: string;
    why: string;
    affectsFsrs: boolean;
    card: PublicCard;
  } | null;
};

export function timezone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return "UTC";
  }
}
