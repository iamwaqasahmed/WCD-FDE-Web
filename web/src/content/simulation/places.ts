import type { FactTableData } from "./table";

export const siteTable: FactTableData = {
  caption: "Facilities in the generator site table",
  columns: [
    { key: "id", label: "Id" },
    { key: "name", label: "Name" },
    { key: "zone", label: "Zone" },
  ],
  rows: [
    { id: "h-nakhl", name: "Nakhl General Hospital", zone: "zone-hospital" },
    { id: "h-safra", name: "Safra General Hospital", zone: "zone-hospital" },
    { id: "h-wadi", name: "Wadi Specialist Hospital", zone: "zone-private" },
    { id: "h-ain", name: "Ain Diabetes and Eye Center", zone: "zone-hospital" },
    { id: "phc-nakhl-01", name: "Nakhl Central PHC", zone: "community" },
    { id: "phc-safra-03", name: "Safra South PHC", zone: "community" },
    { id: "phc-wadi-02", name: "Wadi Family PHC", zone: "community" },
    { id: "phc-rim", name: "Rim Village PHC", zone: "community" },
  ],
};

export const zoneTable: FactTableData = {
  caption: "Hosting zones",
  columns: [
    { key: "id", label: "Id" },
    { key: "holds", label: "What runs there" },
  ],
  rows: [
    { id: "zone-hospital", holds: "Nakhl, Safra, and Ain. Ain publishes slots only as a nightly file." },
    { id: "zone-private", holds: "Wadi, and the two private-cloud sites site-a and site-b. This is where a team may deploy, and where patient data may be processed." },
    { id: "zone-public", holds: "ext-large, the one external model. Public content only, and only through the course gateway." },
  ],
};

export const calendarTable: FactTableData = {
  caption: "Case calendar fixed for every seed",
  columns: [
    { key: "mark", label: "Mark" },
    { key: "when", label: "When" },
  ],
  rows: [
    { mark: "History window", when: "8 January 2023 through 31 December 2026" },
    { mark: "Working week", when: "Sunday to Thursday. Friday and Saturday are the weekend." },
    { mark: "Engagement opens", when: "10 January 2027, which is Week 1 Day 1" },
    { mark: "Ramadan hours begin", when: "8 February 2027, the Monday after Week 4" },
    { mark: "Eid al-Fitr closure", when: "10–12 March 2027. SLA clocks skip these dates." },
    { mark: "Sponsor deadline", when: "Live before Ramadan: 8 February 2027" },
  ],
};

export const clockTable: FactTableData = {
  caption: "Course days mapped onto the engagement calendar",
  columns: [
    { key: "week", label: "Course week" },
    { key: "dates", label: "Case dates" },
    { key: "releases", label: "Releases" },
  ],
  rows: [
    { week: "Week 1", dates: "10–14 January 2027", releases: "rel-w1d1 … rel-w1d5" },
    { week: "Week 2", dates: "17–21 January 2027", releases: "rel-w2d1 … rel-w2d5" },
    { week: "Week 3", dates: "24–28 January 2027", releases: "rel-w3d1 … rel-w3d5" },
    { week: "Week 4", dates: "31 January–4 February 2027", releases: "rel-w4d1 … rel-w4d5" },
  ],
};
