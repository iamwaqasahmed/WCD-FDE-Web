import type { FactTableData } from "./table";

export const lawTable: FactTableData = {
  caption: "Fictional statutes and the real instruments they resemble",
  columns: [
    { key: "name", label: "In the case" },
    { key: "resembles", label: "Resembles, for teaching only" },
  ],
  rows: [
    { name: "Personal Data Statute (PDS)", resembles: "Saudi Personal Data Protection Law" },
    { name: "National Data Classification Standard (NDCS)", resembles: "National data-classification rules" },
    { name: "National Cyber Controls (NCC)", resembles: "National cybersecurity controls" },
    { name: "National AI Ethics Principles (NAEP)", resembles: "National AI ethics principles" },
  ],
};
