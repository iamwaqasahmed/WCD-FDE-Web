import { gateCard, huntCard, sequenceCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "p02-vignette-01",
    topicSlug: "p02",
    clusterId: "prep",
    title: "The printout after a test run",
    prompt: "The chapter asked you to read the printout before the next step. What should you do?",
    explanation:
      "OK means the tests passed. FAILED means at least one test did not pass. A traceback is the block of file names above FAILED. The last file name is the file to reopen. If the chapter says to paste again when spaces broke, paste again from the chapter file. Do not repair spaces by eye. Spaces at the start of a Python line are part of the program.",
    nearMiss:
      "Reopening the named file is close. Editing the paste by hand still changes the program the chapter authorized.",
    teach: {
      do: "Read OK or FAILED, open the traceback, reopen the named file, and paste again from the chapter file when the chapter says so.",
      refuse: "Refuse to ignore FAILED, repair pasted spaces by hand, or treat a missing prompt as success.",
      evidence: "An OK line, or a traceback that names a file, is the evidence that changes the next step.",
      weak: "A weak learner treats FAILED as noise and continues to the next heading.",
    },
    difficulty: "intro",
    packet: {
      setting: "A first setup morning on the learner's own machine. Invented parallel case for the floor skill.",
      facts: [
        "The terminal stood in the folder the chapter named. The version print was 3.12 or newer.",
        "The authorized test run finished. The prompt returned.",
        "The printout shows FAILED. Above that line is a traceback. The last file name in the traceback is a student file the chapter told you to keep.",
        "The chapter says that if a paste fails, paste again from the chapter file. It does not authorize repairing spaces by hand.",
      ],
      ask: "What is the next setup decision?",
    },
    choices: [
      {
        id: "a",
        text: "Treat the returned prompt as success, skip the FAILED line, and start the next chapter.",
      },
      {
        id: "b",
        text: "Install a package from a search result, because FAILED usually means a missing library.",
      },
      {
        id: "c",
        text: "Read FAILED, reopen the file named last in the traceback, and paste again from the chapter file rather than editing spaces by hand.",
      },
      {
        id: "d",
        text: "Close the terminal window and open a new one in a guessed folder, then rerun without reading the traceback.",
      },
    ],
    correctChoiceId: "c",
    distractorNotes: {
      a: "A returned prompt means the command finished. FAILED still means at least one test did not pass.",
      b: "A command that is not recognized is a different failure. A traceback names a file. A random install is a refused repair.",
      d: "Guessing the folder is the first floor failure. The traceback already names the file to reopen.",
    },
  }),
  gateCard({
    cardId: "p02-gate-01",
    topicSlug: "p02",
    clusterId: "prep",
    title: "A client laptop that blocks installs",
    prompt: "Python is missing and installs are blocked. Choose go, pause, or refuse for a personal installer.",
    explanation:
      "On a client laptop, use the approved path. If installs are blocked, stop and ask. A personal installer can violate the client's software rule even if it would make Python appear. The approved path is the path.",
    nearMiss:
      "Pausing only long enough to download the installer onto a personal drive still sideloads software the client blocked.",
    teach: {
      do: "Stop, ask for the approved path, and write the block in the private setup note.",
      refuse: "Refuse a random installer, a sideload, and a guess that the shared machine already has the right version.",
      evidence: "A version print from the approved software path, 3.12 or newer, would let setup continue.",
      weak: "A weak learner installs whatever a search result offers so the morning can look finished.",
    },
    difficulty: "core",
    situation:
      "You are on a client laptop for a first environment check. The version command is not recognized. The laptop blocks installs. A colleague offers a personal installer from the internet. The client's software center is the named approved path, and it has not yet been asked.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Going would install software the client blocked and skip the approved path.",
      pause:
        "A pause that still downloads the personal installer is not a stop. Ask the software-center owner first.",
      refuse: "Refuse the personal installer. Stop and ask for the approved path.",
    },
  }),
  huntCard({
    cardId: "p02-hunt-01",
    topicSlug: "p02",
    clusterId: "prep",
    title: "The setup private note",
    prompt: "Read the learner's private note. Which weakness is the floor failure?",
    explanation:
      "The floor artifact is a private note of the Python command that works on this machine, the version printed, and the folder the terminal must stand in. The note must not claim that a missing prompt is success, that a random install is approved, or that a guessed folder is confirmed. Quotes around a path with a space keep the path as one name.",
    nearMiss:
      "Forgetting the date on the note is a traceability gap. The first failure is treating a missing prompt and a guessed folder as done.",
    teach: {
      do: "Reprint the version, list the named folder, wait for the prompt, and write the working command.",
      refuse: "Refuse a note that records a guess, a random install, or a still-running command as success.",
      evidence: "A listing of the expected folder, a version print, a returned prompt, and an OK line would repair the note.",
      weak: "A weak learner writes that setup is fine because the window opened.",
    },
    difficulty: "core",
    artifact: {
      kind: "note",
      title: "Private setup note",
      body: "Opened a terminal somewhere under the course tree. Did not list files. python was not recognized, so a package from a search page was installed. A path with a space was typed without quotes. The next command is still sitting with no prompt, so that step is done. The paste looked wrong, so the leading spaces were repaired by eye. Version was not printed after the install.",
    },
    choices: [
      {
        id: "a",
        text: "The note uses plain sentences, so an instructor may find it too informal.",
      },
      {
        id: "b",
        text: "The note should have started with Git, because the floor is mainly version control.",
      },
      {
        id: "c",
        text: "The note is weak mainly because it does not name a cloud region for the laptop.",
      },
      {
        id: "d",
        text: "The note treats a guessed folder, a random install, a split path, a missing prompt, and a hand-repaired paste as a finished setup.",
      },
    ],
    correctChoiceId: "d",
    strongerMove:
      "Stand in the named folder, list the files, keep quotes on a path with a space, print a version of 3.12 or newer with the working command, wait for the prompt, paste again from the chapter file if spaces broke, and ask rather than install a random package.",
  }),
  sequenceCard({
    cardId: "p02-sequence-01",
    topicSlug: "p02",
    clusterId: "prep",
    title: "Setup morning without guessing",
    prompt: "Place these floor moves in order. Each later move depends on evidence from the earlier one.",
    explanation:
      "Stand in the folder the chapter names and list files. Print a version of 3.12 or newer and keep that command name. Run the authorized command and wait until the prompt returns. Read OK or FAILED, and read a traceback for the file to reopen. A second guess leaves the first guess unchanged.",
    nearMiss:
      "Printing a version before confirming the folder can succeed in the wrong place. Reading a printout before the prompt returns treats a still-running command as finished.",
    teach: {
      do: "Confirm the folder, print the version, wait for the prompt, then read the printout.",
      refuse: "Refuse to guess the folder, skip the version print, or start the next command while the prompt is absent.",
      evidence: "A listing, a version print, a returned prompt, and an OK or FAILED line are the floor facts.",
      weak: "A weak learner types the next command because the window looks idle.",
    },
    difficulty: "intro",
    items: [
      { id: "folder", text: "Stand in the folder the chapter names, list the files, and stop if the expected names are missing." },
      { id: "version", text: "Print the Python version with the command that works on this machine, confirm 3.12 or newer, and keep that name." },
      { id: "prompt", text: "Run the authorized command and wait until the prompt returns before typing anything else." },
      { id: "printout", text: "Read OK or FAILED. If FAILED, read the traceback and reopen the last named file." },
    ],
    correctOrder: ["folder", "version", "prompt", "printout"],
    dependencies: [
      ["folder", "version"],
      ["version", "prompt"],
      ["prompt", "printout"],
    ],
  }),
];
