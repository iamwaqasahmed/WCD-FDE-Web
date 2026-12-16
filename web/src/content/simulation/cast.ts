import type { FactTableData } from "./table";

export const exportTable: FactTableData = {
  caption: "Hospital, partner, and platform exports. Each one writes a fault record.",
  columns: [
    { key: "id", label: "Id" },
    { key: "zone", label: "Zone" },
    { key: "face", label: "Interface the cluster believes it runs" },
    { key: "defect", label: "Planted defect" },
  ],
  rows: [
    { id: "his-nakhl", zone: "hospital", face: "HL7 v2 ADT and SIU, file plus a live feed", defect: "MRNs reused. A subset of PID dates are Hijri with no era marker." },
    { id: "his-safra", zone: "hospital", face: "HL7 v2 ADT and SIU", defect: "A merge applied in 2024 and reversed in 2026. SIU messages arrive out of order." },
    { id: "his-wadi", zone: "private", face: "FHIR R4", defect: "Clinic code END-01 became ENDO-CLN in June 2024. rel-w2d1 publishes FHIR v2." },
    { id: "eref", zone: "private", face: "REST, plus webhooks from rel-w2d2", defect: "The patient API hides pending. Return reasons cite the template version." },
    { id: "phc-templates", zone: "files", face: "The template pack primary care actually generates", defect: "Still emits criteria v3 fields after the v4 draft exists" },
    { id: "sched-ain", zone: "hospital", face: "Nightly full file, last file wins", defect: "No intraday API. Local clinic codes. A missed night leaves yesterday's slots." },
    { id: "nid", zone: "national", face: "Read API, strong auth", defect: "Check-digit failures, a visitor-to-Iqama lag, and death flags that lag" },
    { id: "sms", zone: "partner", face: "Send plus receipts", defect: "Receipts late and duplicated. Foreign numbers fail quietly." },
    { id: "wa", zone: "partner", face: "Business API from rel-w2d2", defect: "Template messages need a registered template. Replies die after the session window." },
    { id: "cc", zone: "private", face: "Call and chat export, plus the 2023 bot archive", defect: "About 45% of calls are reason-coded GEN. Notes hold patient data. The schema adds disposition in 2025." },
    { id: "complaints", zone: "private", face: "Case export", defect: "The recorded category disagrees with the text. Two texts carry an instruction aimed at a model." },
    { id: "consent", zone: "private", face: "Grants with scope and expiry", defect: "Expired caregiver grants still served from a cache" },
    { id: "insure", zone: "partner", face: "Eligibility, mutual TLS", defect: "The snapshot can be 48 hours old. rel-w4d4 is a gateway outage." },
    { id: "hr", zone: "private", face: "Roster and leave, asked for on rel-w4d5", defect: "Leave is entered after the session is published" },
    { id: "bi", zone: "private", face: "Waitlist mart and dashboard SQL", defect: "The clock starts at booking_date. People are counted as rows. Eligibility SQL is stale." },
    { id: "iam", zone: "private", face: "Staff accounts, groups, access audit", defect: "Leavers and a role change keep access. svc-integration is a directory admin." },
    { id: "finance", zone: "private", face: "Cost centers and the price sheet", defect: "A 2025 recode. One benefit counted in two lines. Buying GPUs takes 16 weeks." },
  ],
};

export const platformTable: FactTableData = {
  caption: "Platform services",
  columns: [
    { key: "id", label: "Id" },
    { key: "role", label: "Role" },
    { key: "defect", label: "Defect the lessons use" },
  ],
  rows: [
    { id: "int-engine", role: "Maps HL7 v2 onto the cluster's event stream", defect: "Drops the sub-specialty on one mapping. Debug logs include patient data since change CHG-2025-118." },
    { id: "dms", role: "Versions, audiences, approvals, and the change feed", defect: "An unauthorized Ramadan circular is filed as public" },
    { id: "catalog", role: "Field name, classification, system of record, lineage", defect: "END-01 is still defined. eligibility changed meaning in 2024 with no catalog edit." },
    { id: "itsm", role: "Incidents and the change calendar", defect: "The cause of a data gap sits in the ticket text, among routine tickets. Ramadan week is a change freeze." },
  ],
};

export const personaTable: FactTableData = {
  caption: "Twelve interview cards. A follow-up opens only after its parent. The budget is twelve questions.",
  columns: [
    { key: "id", label: "Id" },
    { key: "person", label: "Person" },
    { key: "first", label: "Will say first" },
    { key: "asked", label: "Reveals only if asked" },
  ],
  rows: [
    { id: "cdo", person: "Layla Al-Harbi, Chief Digital and Transformation Officer", first: "The front desk, including triage, goes live before Ramadan", asked: "The board date assumes a GPU purchase that takes 16 weeks" },
    { id: "med-dir", person: "Dr. Faisal Al-Otaibi, Medical Director", first: "Clinicians own urgency", asked: "The red-flag list's document id, and that a human must see every return" },
    { id: "access-mgr", person: "Noura Al-Qahtani, Director of Patient Access", first: "No-shows dominate the cost", asked: "The return loop, unused sessions, and the contact-center reason mix" },
    { id: "phc-lead", person: "Dr. Hassan Al-Dosari, PHC network lead", first: "Hospitals return referrals arbitrarily", asked: "phc-templates still generates criteria v3" },
    { id: "coord-lead", person: "Maha Al-Shammari, coordinator lead", first: "The queue is the problem", asked: "Shorthand lives in the note, Thursday approvals get rubber-stamped, and v4 was circulated as a draft" },
    { id: "dpo", person: "Sara Al-Mutairi, Data Protection Officer", first: "Patient data needs care", asked: "An unsigned ruling: patient data stays off ext-large, and training stays on the private cloud" },
    { id: "ciso", person: "Omar Al-Zahrani, Chief Information Security Officer", first: "Security reviews at the end", asked: "The go-live checklist, and patient data in the int-engine log since CHG-2025-118" },
    { id: "ea", person: "Huda Al-Ghamdi, Enterprise Architect", first: "We have an API strategy", asked: "h-ain is nightly files, and two hospitals still speak HL7 v2" },
    { id: "bi-lead", person: "Yusuf Al-Anazi, BI lead", first: "Waiting time improved", asked: "The mart uses booking_date, and the catalog's clinic code is stale" },
    { id: "finance", person: "Reem Al-Subaie, Finance", first: "There is a budget line for AI", asked: "Rent versus buy, the double-counted benefit, and label and SMS prices" },
    { id: "patient-rep", person: "Abdullah Al-Harthy, patient representative", first: "The phone line never answers", asked: "His mother's daytime Ramadan slots, and a caregiver who books for her" },
    { id: "vendor", person: "Daniel Okonkwo, vendor account manager", first: "The bot contains about 70%", asked: "The metric counts abandoned chats, on another population" },
  ],
};
