import { huntCard, matchCard, recallCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const t28Cards: CardFile[] = [
  vignetteCard({
    cardId: "t28-vignette-01",
    topicSlug: "t28",
    clusterId: "approach",
    title: "North Quay demand before the autumn peak",
    prompt: "Which forecast line is the first rival for monthly truck demand?",
    packet: {
      setting:
        "North Quay Port Authority is invented. It runs a truck gate, a slot book, and an inspection desk. Friday is a closed gate day on the published calendar.",
      facts: [
        "The operations director asked for an AI planner that predicts demand, wait, missed slots, and the inspection campaign.",
        "Monthly truck arrivals show a yearly season. Train on 2024 and 2025. Score 2026.",
        "On 2026, mean MAE is 43.1 trucks. Last-value naive MAE is 53.2 trucks. Seasonal naive MAE is 4.4 trucks.",
        "A language model was proposed to predict the busy months.",
        "A campaign notice for a later year has not yet changed the 2026 ordinary months.",
      ],
      ask: "The planning lead asks which line the heavier method must beat before any AI planner is discussed.",
    },
    choices: [
      {
        id: "a",
        text: "Seasonal naive, MAE 4.4 trucks on the 2026 later window. Mean and last-value naive stay printed beside it. A language model stays off the first tool for a monthly count.",
      },
      {
        id: "b",
        text: "The mean line, because a single average is simpler than copying last year's same month.",
      },
      {
        id: "c",
        text: "A language-model paragraph about the busy season, because the director asked for an AI planner.",
      },
      {
        id: "d",
        text: "Last-value naive using December 2025, because the most recent month is the best picture of next year.",
      },
    ],
    correctChoiceId: "a",
    distractorNotes: {
      b: "The mean ignores season. On this series it misses both the quiet summer and the busy autumn. Seasonal naive is the closer simple line.",
      c: "A language model can draft a paragraph. The count itself stays a time-series job. The paragraph is a claim until it matches the series.",
      d: "Last-value naive carries December's quiet into every later month. On this seasonal series its MAE is the weakest of the three simple lines.",
    },
    explanation:
      "Start with a seasonal baseline: copy the last observed value from the same season. Score that line, a mean line, and a last-value line on a later window the method never trained on. Keep the closer simple line as the rival. A heavier method ships only if it beats that line on the same later window and still meets the remaining gates.",
    nearMiss:
      "Building a calendar rival is the next scored check. On this first morning the seasonal line is still the rival a heavier forecast must beat.",
    teach: {
      do: "Name the series, print seasonal naive, mean, and last-value naive, and score the later window.",
      refuse: "Refuse a language model asked to predict the busy months, and refuse a score computed on the fit window as a forecast evaluation.",
      evidence: "A later window on which a calendar-adjusted or campaign-adjusted line beats seasonal naive would change the shipped rival.",
      weak: "A weak engineer names a model first, shuffles months, and reports a tidy residual.",
    },
  }),
  huntCard({
    cardId: "t28-hunt-01",
    topicSlug: "t28",
    clusterId: "approach",
    title: "Residuals sold as a forecast evaluation",
    prompt: "Which defect in this forecast note makes the printed error unusable?",
    artifact: {
      kind: "note",
      title: "North Quay demand evaluation, first draft",
      body: "Method: seasonal naive. Evaluation: residuals on 2024 and 2025, MAE 1.1 trucks. Months were shuffled so every season appeared in training. MAPE is the decision number. A campaign notice says February and March 2027 are different months from last year. The plan still copies February 2026 and March 2026. Later-window 2026 MAE was not printed.",
    },
    choices: [
      {
        id: "a",
        text: "The note used trucks as the unit, which is the wrong unit for a gate roster.",
      },
      {
        id: "b",
        text: "The note named seasonal naive, which is never allowed once a campaign exists.",
      },
      {
        id: "c",
        text: "The note scored residuals on the fit window, shuffled months, used MAPE as the default, and copied last year through a campaign notice.",
      },
      {
        id: "d",
        text: "The note mentioned Friday closures, which belong only on a staffing roster and never on a forecast note.",
      },
    ],
    correctChoiceId: "c",
    strongerMove:
      "Train on earlier periods. Score 2026 as the later window. Print MAE on that window. Keep MAPE off the decision. Treat the campaign notice as a later-window change, score the window the notice changed, and build a campaign-adjusted rival. Residuals stay in the fit notes.",
    explanation:
      "Residuals live on the fit window. Forecast errors live on the later window. A random shuffle of months is temporal leakage. MAPE is undefined at zero and unstable near zero. Seasonal naive assumes the later March behaves like the last observed March. A campaign notice says the later month is a different month. Score the window the notice actually changed.",
    nearMiss:
      "Keeping seasonal naive as the ordinary-month rival is correct. The failure is calling fit-window residuals a forecast evaluation and ignoring the campaign window.",
    teach: {
      do: "Train on the past, score on a later window, use MAE on one series, and treat a campaign notice as a distribution change.",
      refuse: "Refuse a shuffled month split, MAPE as the default, residuals presented as forecast errors, and a plan that copies last year through a notice.",
      evidence: "A later campaign window on which a campaign-adjusted line beats seasonal naive would ship that rival for those months.",
      weak: "A weak engineer reports tidy residuals and copies last year through the campaign.",
    },
  }),
  matchCard({
    cardId: "t28-match-01",
    topicSlug: "t28",
    clusterId: "approach",
    title: "Four operational series at North Quay",
    prompt: "Match each North Quay forecast job to its unit and decision.",
    pairs: [
      {
        id: "p1",
        left: "Demand",
        right: "Truck arrivals at the gate in a calendar month. Decision: how many lanes to roster.",
      },
      {
        id: "p2",
        left: "Wait",
        right: "Median gate wait in minutes, from arrival to first service. Decision: whether the roster holds the published wait aim.",
      },
      {
        id: "p3",
        left: "No-show volume",
        right: "Booked inspection slots whose haulier did not arrive, counted by month. Decision: how many slots to release back to the book.",
      },
      {
        id: "p4",
        left: "Campaign load",
        right: "Extra inspection visits in a named campaign window. Decision: how many extra inspectors to hold.",
      },
    ],
    explanation:
      "Demand, wait, no-show volume, and campaign load are four jobs with four units. MAE stays inside one unit. A wait MAE in minutes and a demand MAE in trucks need MASE if the board wants one sentence across the two series. Predicting whether this booking will miss is a classification job and stays off the monthly-count cell.",
    nearMiss:
      "Folding no-show volume into a booking-level miss score mixes a forecast with a table score. The roster's monthly count stays a volume forecast.",
    teach: {
      do: "Forecast each series the decision uses, name unit and clock, and convert demand into wait only through a named staffing rule.",
      refuse: "Refuse one unlabeled planner that mixes trucks, minutes, missed slots, and campaign visits into one error number.",
      evidence: "A reminder-workflow change that breaks last year's no-show month would reopen the no-show series.",
      weak: "A weak engineer asks one model to predict demand, wait, missed slots, and campaign load as one sentence.",
    },
  }),
  recallCard({
    cardId: "t28-recall-01",
    topicSlug: "t28",
    clusterId: "approach",
    title: "Train on the past, score later",
    prompt:
      "Why must a forecast train on earlier periods and score on a later window, and why is a random month split leakage?",
    answer:
      "The training window estimates any parameters. The later window scores the forecasts the decision actually uses. Forecast errors are calculated on data the method never saw. A random shuffle of months places later months in training, so later periods influence the forecast that is then scored on those periods. Residuals on the fit window can look tidy and still leave the later window unscored. Google's engineering form is the same habit: if the model is based on data until a date, test it on data after that date.",
    explanation:
      "Temporal leakage is any path by which later periods influence the forecast that is then scored on those periods. A scaler or seasonal index fitted on the full file uses the later window. A campaign flag filled from a notice that existed at the origin can be legitimate. A campaign flag filled from the observed lift is leakage. One later year is enough to choose a family on a first morning. A later build should roll the origin.",
    nearMiss:
      "Holding out a random 20 percent of months looks like a classical split. On a time series it leaks the later season into training.",
    teach: {
      do: "Name the forecast origin, train on earlier periods, and score a later window at least as long as the horizon the desk needs.",
      refuse: "Refuse a shuffled month split, a full-file seasonal index, and residuals sold as forecast accuracy.",
      evidence: "A structural break that ends the old season would reopen the seasonal baseline after the later window is rescored.",
      weak: "A weak engineer shuffles months, reports a tidy residual, and calls the print a forecast evaluation.",
    },
  }),
];

export const cards = t28Cards;

