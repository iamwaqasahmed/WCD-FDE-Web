export type TableColumn = {
  key: string;
  label: string;
};

export type FactTableData = {
  caption: string;
  columns: TableColumn[];
  rows: Record<string, string>[];
};
