import { gateCard, huntCard, matchCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "p04-vignette-01",
    topicSlug: "p04",
    clusterId: "prep",
    title: "Which fields may leave the private region",
    prompt: "A vendor asks to send claimant files to the public model so answers look more complete. What place decision do you make?",
    explanation:
      "Public cloud, private cloud, and a restricted zone are different places. A public model is a different place from the client's private region. Claimant files sit in the private cloud. Public leaflets may be answered from a public model. Logs, traces, backups, and vendor telemetry are copies. Prompt-only residency is unfinished. A vendor default region is a claim until the residency rule is named.",
    nearMiss:
      "Allowing claimant files into the public model for a demo, labeled as temporary, still places private fields in the wrong zone.",
    teach: {
      do: "Ask which zone holds each field, including copies. Keep claimant files in the private region. Allow only leaflets classed as public to the public model.",
      refuse: "Refuse treating cloud as one public bucket, and refuse a vendor default region as the residency ruling.",
      evidence: "A residency ruling, a named region, and a copy map for logs and telemetry would change a field's allowed place.",
      weak: "A weak reviewer nods at it is in the cloud and never asks where a field is processed.",
    },
    difficulty: "core",
    packet: {
      setting: "A benefits portal. Invented parallel case. Claimant files sit in a private region. Public leaflets are classed as public.",
      facts: [
        "The portal deploys to a private region. The public model is a different place.",
        "A vendor offers a default region in another country and says the default is the usual production place.",
        "The vendor also asks to send claimant files to the public model so answers can cite more context.",
        "Logs from the portal currently include claimant identifiers. Nobody has named where those logs are stored.",
      ],
      ask: "Which place decision belongs in the review note?",
    },
    choices: [
      {
        id: "a",
        text: "Send claimant files to the public model, because the portal is already in the cloud and the answers will look more complete.",
      },
      {
        id: "b",
        text: "Accept the vendor default region, because a named provider region is automatically the residency ruling.",
      },
      {
        id: "c",
        text: "Keep the prompt private and ignore logs, because residency is only about the text typed into the model.",
      },
      {
        id: "d",
        text: "Keep claimant files in the private region, allow only public leaflets to the public model, treat the default region as a claim, and ask where logs and other copies sit.",
      },
    ],
    correctChoiceId: "d",
    distractorNotes: {
      a: "A public model is a different place. Private fields do not follow a completeness wish.",
      b: "A vendor default region is a claim until the residency rule is read.",
      c: "Logs, traces, embeddings, backups, and vendor telemetry are copies. Prompt-only residency is unfinished.",
    },
  }),
  gateCard({
    cardId: "p04-gate-01",
    topicSlug: "p04",
    clusterId: "prep",
    title: "A secret on the deploy slide",
    prompt: "The review pack includes a live credential on a slide. Choose go, pause, or refuse for accepting that pack.",
    explanation:
      "A secret is a credential that must not sit in a prompt, a slide, or an image. It lives in a secret manager. Production secrets stay out of development. A review that cannot point at the secret path is unfinished. A later reader should see which questions were answered and which remain open.",
    nearMiss:
      "Pausing to crop the slide for the minutes, while leaving the credential in the shared pack, still copies the secret.",
    teach: {
      do: "Refuse the pack as a finished review. Ask where secrets live. Write the open item with the date.",
      refuse: "Refuse a secret on a slide, in a prompt, in a repository, or in an image layer.",
      evidence: "A secret-store path, a runtime identity that reads secrets, and a pipeline identity that cannot read production secrets would change the review.",
      weak: "A weak reviewer skips the secret question because the URL is green.",
    },
    difficulty: "intro",
    situation:
      "Deploy review for the benefits portal. The pack says the service is in the cloud. One slide prints a live database credential so operators can see it. The probe question and the rollback target are unanswered. The reviewer is asked to mark the review complete so the demo can proceed.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Going would accept a leaked credential and an unfinished review.",
      pause:
        "A pause that still circulates the slide leaves the secret copied. The pack cannot be accepted until the credential is removed and the secret path is named.",
      refuse: "Refuse the pack as complete. Remove the secret from the slide. Ask where the credential lives.",
    },
  }),
  huntCard({
    cardId: "p04-hunt-01",
    topicSlug: "p04",
    clusterId: "prep",
    title: "The deploy review note",
    prompt: "Read the review note. Which weakness leaves the five questions unanswered?",
    explanation:
      "A deploy review asks which zone and region, which identity deploys and which identity reads secrets, where secrets live, what the probe checks, and how rollback returns a named artifact. A URL that answers is a reachable process. A friendly name is a pointer. The digest or hash names the bytes. Deployed with no version and no rollback is an unfinished review.",
    nearMiss:
      "A missing cluster-size estimate is outside this floor. The first failure is a slogan review with no place, identity, secret, probe, or rollback a person can point at.",
    teach: {
      do: "Write the five answers or the open items, and date the note.",
      refuse: "Refuse it is in the cloud as a place, a green URL as proof of the approved artifact, and a review with no record.",
      evidence: "A named region, a named identity, a secret-store path, a probe that reports the hash, and a rollback target would finish the floor review.",
      weak: "A weak reviewer nods and later retells the meeting as they said it was fine.",
    },
    difficulty: "core",
    artifact: {
      kind: "note",
      title: "Benefits portal deploy review",
      body: "The service is in the cloud. The URL answered, so the approved artifact is live. A shared administrator account was used so the demo would not wait. The previous version was not named. The probe was not asked what it checks. Claimant files and public leaflets were described as the same place. The note ends: review complete.",
    },
    choices: [
      {
        id: "a",
        text: "The note treats the cloud as a place, a URL as the approved bytes, a shared admin as normal, and leaves probe, rollback, secrets, and zone unanswered.",
      },
      {
        id: "b",
        text: "The note should have required a cloud certification from every reviewer before the meeting.",
      },
      {
        id: "c",
        text: "The note is weak mainly because it does not choose a Kubernetes object for the portal.",
      },
      {
        id: "d",
        text: "The note should have accepted the vendor brochure as the residency ruling so the review could close.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Ask and write the five questions: private region for claimant files, pipeline identity to deploy, separate runtime identity for secrets, secret manager rather than slide or image, probe for health and registered hash, rollback to the previous approved artifact. Keep public leaflets and claimant files in different places.",
  }),
  matchCard({
    cardId: "p04-match-01",
    topicSlug: "p04",
    clusterId: "prep",
    title: "Place, identity, secret, and artifact decisions",
    prompt:
      "Match each review finding to the decision a non-engineer reviewer should write. The findings are from the benefits-portal pack.",
    explanation:
      "Place, identity, network, artifact, and secret are different questions. A tag can move. A digest names the bytes. Sign-in is not authorization. A demo environment is not production. Write the five answers or the open items.",
    nearMiss:
      "Treating a friendly tag as the running bytes, or treating a shared admin as least privilege, both skip a question the review still owes.",
    teach: {
      do: "Ask which bytes run, which identity may act, where the secret lives, and which environment the URL belongs to.",
      refuse: "Refuse a URL as proof, a tag as a digest, and a shared administrator account as normal.",
      evidence: "A probe that reports the hash, a named rollback target, and a secret-store path would close those open items.",
      weak: "A weak reviewer treats a green demo URL as a production deploy.",
    },
    difficulty: "core",
    pairs: [
      {
        id: "p1",
        left: "The pack names only a friendly image tag, and the URL answered.",
        right: "Ask which digest or hash is running. A tag can move. A URL is not proof of the approved bytes.",
      },
      {
        id: "p2",
        left: "The pipeline identity can also read production secrets.",
        right: "Refuse that identity. Deploy and secret-read are different grants. Least privilege is the smallest useful grant.",
      },
      {
        id: "p3",
        left: "The demo URL is green in a public region, and claimant files were used.",
        right: "Label it as a demo. Do not treat it as the deploy zone. Ask which fields may enter that place.",
      },
      {
        id: "p4",
        left: "No previous artifact is named, and the probe question was skipped.",
        right: "Leave rollback and probe as open items. Ask which previous approved artifact returns, and what health and version the probe reports.",
      },
    ],
  }),
];
