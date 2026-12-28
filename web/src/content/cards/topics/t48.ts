import { gateCard, recallCard, sequenceCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t48-vignette-01",
    topicSlug: "t48",
    clusterId: "operations",
    title: "Rimal status service called deployed",
    prompt: "Rimal Municipality asked for a permit-status assistant on the city's private cloud. The sponsor says the service is deployed. What is still missing from a go?",
    packet: {
      setting: "Invented parallel case: Rimal Municipality permit desk. Not a real client.",
      facts: [
        "A laptop demo answers, using a development password, an image tagged latest, and a process running as root.",
        "The health line opens a TCP connection. Weights can still be loading. The line stays green.",
        "A candidate adapter has a display name that resembles the registered row. The hashes have not been compared.",
        "Applicant files stay on the city's network. A public model may answer only from public leaflets.",
        "No previous hash is named as the rollback target.",
      ],
      ask: "What turns the deployment claim into a fact?",
    },
    choices: [
      {
        id: "a",
        text: "Accept the green URL. The laptop already answers a status question.",
      },
      {
        id: "b",
        text: "Pin the tested digest and the registered hash, probe readiness and the loaded hash, attach production secrets, run as non-root, smoke the desk path, and name the previous hash as rollback.",
      },
      {
        id: "c",
        text: "Ship the lookalike adapter because the display name matches, and keep the TCP check as the serving probe.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "A URL that answers is a claim. The note still names no digest, no hash, no probe body, and no rollback target.",
      c: "A familiar display name is a lookalike until the hash matches the register. A socket probe does not report the loaded weights.",
    },
    explanation:
      "A release names artifact identity, hash, probe, environment split, secrets, and rollback target. Readiness stays failed while weights load. Production reads production secrets. Private fields stay in the allowed zone. A missing name is a no-go.",
    nearMiss:
      "Promoting the tested digest while leaving the probe as a TCP check is the near miss. The operator still cannot see which hash answered.",
    teach: {
      do: "Pin digest and hash. Load then answer. Smoke the probe body, the hash against the register, and one desk read. Name rollback before the go.",
      refuse: "A movable tag, a socket-only probe, a crossed development secret, a root process, and a public model for private letters.",
      evidence: "A probe body that matches the register, a passed smoke, and a previous digest still on the register.",
      weak: "\"Deployed successfully\" with no version, and an operator who must call the builder to learn which artifact is live.",
    },
  }),
  gateCard({
    cardId: "t48-gate-01",
    topicSlug: "t48",
    clusterId: "operations",
    title: "Public model for applicant letters",
    prompt: "Rimal's private GPUs are busy. A contractor asks to send applicant letters to a public model for a week. What is the field call?",
    situation:
      "The city zone note keeps applicant files on the city's network. A public model may answer only from public leaflets. The contractor says a public endpoint is faster, and that the private hostname will keep the service looking private. The letters carry applicant identifiers. No written zone ruling allows that copy. The status path can wait or degrade to a local reply from public leaflets.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Sending applicant letters to a public model moves a private field. A private hostname does not keep the field private.",
      pause: "Pause would fit if a written zone ruling were still pending and the letters stayed local meanwhile. Here the ask is to move the letters now.",
      refuse: "A public model is not the deploy zone for private data. A temporary copy until the backlog clears is still a residency incident. Wait or a local degraded path is honest.",
    },
    explanation:
      "The private-cloud URL is the target when the client's rule keeps private fields in that zone. Public leaflets may use the public path the ruling allows. Applicant letters stay on the registered local path.",
    nearMiss:
      "Pausing while a trial copy of letters leaves the zone is the near miss. The copy is already the incident.",
    teach: {
      do: "Keep private fields in the allowed zone, including any model call the release makes. Name the degraded local path.",
      refuse: "A public model as overflow for private letters, and a green private URL offered as residency proof.",
      evidence: "A written zone ruling, and a serving path that still calls only allowed models with allowed classes.",
      weak: "A week of public-model overflow sold as a convenience.",
    },
  }),
  sequenceCard({
    cardId: "t48-sequence-01",
    topicSlug: "t48",
    clusterId: "operations",
    title: "Release sequence for Rimal",
    prompt: "Put the Rimal production release steps in order.",
    items: [
      { id: "pin", text: "Pin the image digest the tests ran against and the model hash the register approved." },
      { id: "rollback", text: "Name the previous digest and hash as the rollback target, with client records left as they are." },
      { id: "probe", text: "Keep readiness failed until the process has loaded that hash and the probe body reports it." },
      { id: "smoke", text: "Smoke the live path: probe body, hash against the register, one desk read, and a clean log line." },
    ],
    correctOrder: ["pin", "rollback", "probe", "smoke"],
    dependencies: [
      ["pin", "rollback"],
      ["rollback", "probe"],
      ["probe", "smoke"],
    ],
    explanation:
      "The chain runs from a tested digest and hash, to a rollback target named before the go, to a probe that reports the loaded hash, to a smoke of the live path. Client records stay as they are. A missing name is a no-go.",
    nearMiss:
      "Smoking the homepage before the probe reports the hash is the near miss. The URL can answer while yesterday's weights are loaded.",
    teach: {
      do: "Promote digest and hash, attach environment secrets, smoke, and leave operator steps a stranger can follow.",
      refuse: "A go with a missing digest, hash, probe, secret path, smoke, or rollback target.",
      evidence: "A captured probe body, a register listing, and a previous digest still in the registry.",
      weak: "A green pipeline treated as a smoke, and a rollback that depends on a movable tag.",
    },
  }),
  recallCard({
    cardId: "t48-recall-01",
    topicSlug: "t48",
    clusterId: "operations",
    title: "What a rollback target contains",
    prompt: "What belongs in a rollback target for a serving release, and what stays unchanged?",
    answer:
      "The rollback target is the previous approved image digest and model hash, the config that belongs with that release, and the statement that client records stay as they are. Rollback selects a previous release. It does not rewrite permit rows, claim rows, or booking rows. After the previous hash is loaded, the probe reports that hash and a smoke confirms the desk path. Platform revision history is finite, so the previous digest still has to sit on the register.",
    explanation:
      "A tag can move. A display name can resemble a registered adapter. The operator needs a hash the probe reports. An SBOM, a signature, and provenance speak about the package. They do not report the loaded weights.",
    nearMiss:
      "Rolling back by editing client records is the near miss. That is a data repair with a different owner. The served hash would stay wrong.",
    teach: {
      do: "Name the previous digest and hash before the go. Confirm they still sit in the registry and on the register.",
      refuse: "A rollback that depends on latest, and a data-rewriting rollback sold as undo.",
      evidence: "A probe body that reports the previous hash after the move, and a smoke of the desk path.",
      weak: "A chat message that names yesterday's tag, and no register row.",
    },
    difficulty: "intro",
  }),
];
