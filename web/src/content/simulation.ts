export type SimulationPlace = {
  name: string;
  lives: string;
  means: string;
};

export type SimulationPart = {
  id: string;
  title: string;
  paragraphs: string[];
  quote?: { text: string; source: string };
  places?: SimulationPlace[];
};

export const simulationParts: SimulationPart[] = [
  {
    id: "engagement",
    title: "The engagement",
    paragraphs: [
      "You are a forward-deployed engineer with one invented client, the Al-Waha Health Cluster, a made-up health system in Saudi Arabia. The job is patient access: referrals, appointments, reminders, and the contact center.",
      "These four weeks are the rehearsal. A later project is a different client.",
    ],
  },
  {
    id: "ask",
    title: "The ask",
    paragraphs: [
      "Leaders will also talk about long waits, abandoned calls, missed appointments, returned referrals, and a chatbot from 2023 that was switched off. Those sentences are claims. The first job is to find which problems are real, how large they are, and which ones an assistant should touch.",
      "A clinician assigns urgency. The assistant routes emergency wording to a person.",
    ],
    quote: {
      text: "An AI virtual front desk that books, reschedules, answers questions, and chases referrals in every hospital, live before Ramadan.",
      source: "The digital leader, in their words",
    },
  },
  {
    id: "cluster",
    title: "The cluster",
    paragraphs: [
      "Three hospitals, a diabetes and eye center, and about 24 primary care centers. Some of those centers are in villages about 200 km from the nearest hospital. The cluster books outpatient care across about 15 specialties.",
      "The engagement opens on 10 January 2027. The weekend is Friday and Saturday. Ramadan begins a few weeks after these four weeks, and clinic hours will change. History in the files runs from 2023 into 2026.",
    ],
  },
  {
    id: "places",
    title: "Three places a system can run",
    paragraphs: [
      "A document that is in force is the rule. A draft is not. A leader’s wish does not override a rule in force.",
    ],
    places: [
      {
        name: "Hospital data centers",
        lives: "Older systems, and a scheduler that sends a nightly file.",
        means: "Some facts arrive late, and some never appear as an API.",
      },
      {
        name: "The private cloud, on two sites",
        lives: "The newer hospital system, the referral platform, and a small GPU quota.",
        means: "Where you may deploy, and where patient data may be processed.",
      },
      {
        name: "One external model",
        lives: "A model the cluster already contracts.",
        means: "Only for content the cluster has classed as public.",
      },
    ],
  },
  {
    id: "simulated",
    title: "What is simulated",
    paragraphs: [
      "Everyone and every facility is invented. Nothing here is a real patient’s record, a real hospital, or a protocol for care. Laws in the case are fictional analogues. Clinical weights and red-flag lists are teaching devices.",
      "The pages, the people you interview, and the systems you call are stand-ins. They behave like the cluster for the length of the rehearsal.",
    ],
  },
  {
    id: "morning",
    title: "How a morning is built",
    paragraphs: [
      "One generated world is shared by everyone on the practice profile, so the morning you open is the morning the checks expect. Each day is one release, named rel-w1d1 through rel-w4d5. That release is the pack the cluster hands you that morning.",
      "You do not receive the full history on the first day. A choice that is reasonable on Monday can be incomplete by Thursday, because a later release brings a file you do not have yet.",
      "People are interview cards. They answer the question you ask. They do not volunteer the constraint that would change the design. Systems you meet later, such as sign-in, a feed, or a private-cloud address, are stand-ins for this rehearsal. They are not the cluster’s production network.",
    ],
  },
  {
    id: "checks",
    title: "How your work is judged",
    paragraphs: [
      "You write into work/. The checks read that folder and say pass or fail. They do not hand back the missing fact, and they do not grade the wording of a prediction or a note.",
      "The grader’s private files, and the notes that name the causes, stay closed. Opening them skips the day.",
    ],
  },
  {
    id: "move",
    title: "How you move",
    paragraphs: [
      "You are one person, and you hold the whole job: the access request, the engineering, the questions, and the sketch. Coding assistants are allowed. Patient data, secrets, and unpublished cluster documents stay out of their prompts.",
      "The solution for a day opens after that day’s checks pass. You read it. You start the next morning from your own work folder.",
    ],
  },
];
