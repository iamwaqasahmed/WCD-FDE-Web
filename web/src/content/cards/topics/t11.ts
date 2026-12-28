import { gateCard, huntCard, matchCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t11-vignette-01",
    topicSlug: "t11",
    clusterId: "engineering",
    title: "Dune catalog shipping path",
    prompt: "Dune Factory Group asked to put the spare-parts catalog in the cloud. What must be named before the catalog is treated as a production path?",
    explanation:
      "Place, identity, digest, config, secret path, and stage gate have to be named. Site East and the plant-services network are the allowed place. A digest the tests ran against is the artifact. Production reads production secrets. A URL that answers is a weaker question.",
    nearMiss:
      "A laptop demo can start a showing. Promoting that demo, a movable latest tag, or a shared administrator account leaves a system the client cannot audit.",
    teach: {
      do: "Name site, network, identities, digest, environment config, secret role, gate, and rollback target before a go.",
      refuse: "Refuse a public demo region for inventory the zone map keeps internal, a secret in the image, and a promotion that rebuilds in production.",
      evidence:
        "A written residency rule, a digest the registry holds, a passed stage gate, and a runtime that can read the production secret would support a go.",
      weak: "A weak engineer treats a green URL as deployed successfully and leaves latest as the production pointer.",
    },
    packet: {
      setting:
        "Dune Factory Group, an invented two-plant manufacturer. Supervisors query spare parts. Inventory quantities stay on the group's network.",
      facts: [
        "The sponsor said to put the catalog in the cloud so both plants can use it. That sentence names no region, network, or residency rule.",
        "The platform lead said the group runs a private cloud and a staging cluster at Site East, and that a public demo region is out of scope.",
        "A contractor laptop demo answers queries with a shared maintenance password and an image tagged latest on a public registry.",
        "The production runtime is intended for a private subnet of the plant-services network. The stage gate sits with the plant operations lead.",
      ],
      ask: "What must be named before the catalog is treated as a production path?",
    },
    choices: [
      {
        id: "a",
        text: "Place a named digest on Site East under named identities, attach production config and secrets, and promote only after the stage gate.",
      },
      {
        id: "b",
        text: "Ship the laptop image tonight, keep the latest tag, and treat an answering URL as proof the approved artifact is running.",
      },
      {
        id: "c",
        text: "Use a public demo region for a week, because both plants can reach a public URL more easily than the private fabric.",
      },
      {
        id: "d",
        text: "Give the pipeline the contractor's shared administrator account so build, deploy, and secret read can proceed without waiting for identity splits.",
      },
    ],
    correctChoiceId: "a",
    distractorNotes: {
      b: "A laptop process copied onto a server has no digest, no pipeline record, and no rollback target.",
      c: "Inventory quantities are classed to stay on the group's network. A convenient public region fails the residency rule.",
      d: "One identity that can push, pull, deploy, and read every secret is a refused grant.",
    },
  }),
  gateCard({
    cardId: "t11-gate-01",
    topicSlug: "t11",
    clusterId: "engineering",
    title: "Production opened the staging password",
    prompt: "The catalog URL answers. Decide whether this release may be called a go.",
    explanation:
      "Production reads production config and production secrets. A process that opened the staging password has crossed environments. The answering URL does not repair that cross. The go waits until the environment selects the production secret by name.",
    nearMiss:
      "Pausing to watch more queries still leaves production holding the wrong credential. The crossed secret is a no-go until the path is repaired.",
    teach: {
      do: "Confirm that production reads production secrets through the production runtime identity, and that the note names the secret by role.",
      refuse: "Refuse a go when production opened a development or staging credential, even if queries succeed.",
      evidence:
        "A secret-store listing that shows the production runtime reading the production secret role, with the value hidden, would reopen the go.",
      weak: "A weak engineer leaves the default file in place because the catalog already answers supervisors.",
    },
    situation:
      "Dune staging received the tested digest. The first production deploy answered a Plant North query. The process opened a default file that still held the staging maintenance password. Production config was supposed to name the production secret. The operations lead asks whether the release can be marked successful because the URL answers.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "An answering URL with a crossed secret is a weak path. Production has staging reach, or staging has been given a production-shaped credential.",
      pause: "Watching more queries does not change which secret the process opened.",
      refuse: "The go stays refused until production selects the production secret by name and the default file leaves the image.",
    },
  }),
  huntCard({
    cardId: "t11-hunt-01",
    topicSlug: "t11",
    clusterId: "engineering",
    title: "A placement note that names too little",
    prompt: "This note is offered as the Dune release record. Which weakness does the note actually contain?",
    explanation:
      "A placement-and-release note names place, identity, digest, config, secret role, gate, and rollback target. A green URL and a movable tag leave the bytes unnamed. A secret value in the note copies the credential into every store that retains the note.",
    nearMiss:
      "The missing digest already weakens the note. Pasting the token, beside a latest pointer and a rebuild rollback, is the defect that copies a secret and loses the bytes.",
    teach: {
      do: "Record the digest the tests ran against, name secrets by role, and write the previous digest as the rollback target.",
      refuse: "Refuse deployed successfully when the digest is unnamed, and refuse a note that carries a token.",
      evidence:
        "A pipeline record of the digest, a runtime pull of that digest, and a rollback target that is a previous digest would complete the note.",
      weak: "A weak engineer pastes the production token for the operator and points production at latest.",
    },
    artifact: {
      kind: "note",
      title: "Dune placement-and-release note, draft",
      body: "The catalog is in the cloud at Site East. The URL answers. Production refers to latest. Rollback: retag latest after a rebuild. Operator step: use token prod-maint-9f3a. Stage gate: the URL was shown to the operations lead. Digest: not recorded.",
    },
    choices: [
      {
        id: "a",
        text: "The note names Site East, and a private-cloud site may never appear in a release record.",
      },
      {
        id: "b",
        text: "The note mentions a stage gate, which a placement note must omit because gates belong only to security reviews.",
      },
      {
        id: "c",
        text: "The note treats an answering URL and a movable latest tag as the release, omits the digest, and pastes a secret value.",
      },
      {
        id: "d",
        text: "The note mentions rollback, and a container release is not allowed to name a previous artifact.",
      },
    ],
    correctChoiceId: "c",
    strongerMove:
      "Record the digest the tests ran against, name the production secret by role, name the previous digest as rollback, and treat the answering URL as supporting colour rather than the release.",
  }),
  matchCard({
    cardId: "t11-match-01",
    topicSlug: "t11",
    clusterId: "engineering",
    title: "Jobs, pointers, and secret paths",
    prompt: "Match each Dune shipping object to the rule that keeps the path auditable.",
    explanation:
      "A tag is a movable pointer. A digest stays with the bytes. Build may push. Production runtime may pull and read production secrets. A pipeline identity that can also read production secrets is a refused grant. Production rebuilds a new artifact the staging tests did not grade.",
    nearMiss:
      "Giving the build identity a production secret read looks convenient for a smoke test. That convenience crosses the identity split.",
    teach: {
      do: "Promote the digest, split build from runtime, and keep production secrets on the production runtime identity.",
      refuse: "Refuse latest as the production identity of the bytes, and refuse a rebuild per environment.",
      evidence:
        "A registry listing of the recorded digest, and an IAM listing that shows build without production secret read, would confirm the split.",
      weak: "A weak engineer promotes latest, rebuilds in production, and lets one administrator account do every act.",
    },
    pairs: [
      {
        id: "digest",
        left: "Digest recorded after the tested build",
        right: "The content identity production promotes. A tag remains a movable pointer.",
      },
      {
        id: "build",
        left: "Pipeline build identity",
        right: "May read source and push to the named repository. Holds no production secrets.",
      },
      {
        id: "runtime",
        left: "Production runtime identity",
        right: "May pull the approved digest and read production secrets. May not push or rewrite IAM.",
      },
      {
        id: "rebuild",
        left: "Production rebuild from the same commit",
        right: "A new artifact the staging tests did not grade. Build once and promote the digest.",
      },
    ],
  }),
];
