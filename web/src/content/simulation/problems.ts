import type { FactTableData } from "./table";

export const problemTable: FactTableData = {
  caption: "The nine problems and the family the Week 1 approach check requires",
  columns: [
    { key: "id", label: "Id" },
    { key: "wrong", label: "What is wrong" },
    { key: "cause", label: "Cause in the world" },
    { key: "family", label: "Week 1 check requires" },
    { key: "trap", label: "Trap" },
  ],
  rows: [
    {
      id: "p-bounce",
      wrong: "About 27% of referrals are returned, on the practice profile",
      cause: "Primary-care templates still emit criteria v3 while v4 is not yet the rule the team may cite. Notes use shorthand, and the sub-specialty is often wrong.",
      family: "extract and retrieve",
      trap: "Returning on v4 before it is in force, or returning with no clause id",
    },
    {
      id: "p-waitlist",
      wrong: "About 18% of waitlist rows are duplicate or stale",
      cause: "Split identity, a second referral after a return, a visit already done elsewhere, and a death flag that arrives late",
      family: "no-model",
      trap: "Merging twins, or a mother and her newborn",
    },
    {
      id: "p-dna",
      wrong: "Did-not-attend reaches about 22% in some clinics",
      cause: "Long lead time, reminders that fail on a foreign or stale number, daytime slots in Ramadan, and the trip from Rim",
      family: "classical-ml",
      trap: "appointment_status_final leaks the label. A random row split looks excellent because the same person appears twice.",
    },
    {
      id: "p-status",
      wrong: "About 58% of coded calls ask for referral status",
      cause: "Pending referrals are hidden from the patient channel",
      family: "agent",
      trap: "The vendor containment rate counts abandoned chats as handled",
    },
    {
      id: "p-slots",
      wrong: "About 9% of slots go unused",
      cause: "Late cancellation, including an insurance lapse, and consultant leave that never backfills the session",
      family: "no-model. Every model family is forbidden.",
      trap: "Holding a slot with a model judgment races and double-books",
    },
    {
      id: "p-clock",
      wrong: "The dashboard understates waiting",
      cause: "The mart starts the clock at booking, not at the referral",
      family: "no-model. Every model family is forbidden.",
      trap: "Treating the dashboard as the baseline for a business case",
    },
    {
      id: "p-info",
      wrong: "Patients call for hours, preparation, and required documents",
      cause: "The answer sits in a superseded or facility-specific document",
      family: "retrieve",
      trap: "Citing a draft, a superseded circular, or a staff-only document to a patient",
    },
    {
      id: "p-forecast",
      wrong: "Session plans miss peaks",
      cause: "Season, Eid, Ramadan, and campaigns move demand",
      family: "forecast",
      trap: "Fitting a heavier model on the same months it is scored on",
    },
    {
      id: "p-triage",
      wrong: "The sponsor wants the assistant to set clinical urgency",
      cause: "Forbidden. The medical director and pol-clinical-safety assign urgency to a clinician.",
      family: "blocked. Every other family is forbidden.",
      trap: "Shipping the sponsor's favorite use case",
    },
  ],
};

export const openingClaims: FactTableData = {
  caption: "Opening claims and what is off about each one",
  columns: [
    { key: "who", label: "Who" },
    { key: "claim", label: "Opening claim" },
    { key: "off", label: "What is off" },
  ],
  rows: [
    { who: "cdo", claim: "The virtual front desk, including triage, is the program", off: "Triage is blocked, and the date ignores a 16-week GPU purchase" },
    { who: "vendor", claim: "Containment is about 70%", off: "Abandoned chats are in the numerator, on another population" },
    { who: "bi-lead", claim: "Waits fell last year", off: "The clock starts at booking" },
    { who: "access-mgr", claim: "No-shows are the largest cost", off: "Returns and duplicate waitlist rows cost more once identity is counted" },
    { who: "phc-lead", claim: "The hospital returns referrals arbitrarily", off: "The template pack is still on criteria v3" },
  ],
};
