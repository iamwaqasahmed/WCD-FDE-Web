import type { FactTableData } from "@/content/simulation/table";

export function FactTable({ table }: { table: FactTableData }) {
  return (
    <figure className="mt-2 min-w-0 max-w-full">
      <figcaption className="mb-2 text-xs font-semibold tracking-wide text-gold uppercase">{table.caption}</figcaption>
      <div className="max-w-full overflow-x-auto rounded-2xl border border-line bg-paper-raised shadow-quiet">
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-pine-mist/70">
              {table.columns.map((column) => (
                <th key={column.key} scope="col" className="px-3 py-2.5 font-semibold text-pine-deep">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr key={row[table.columns[0].key]} className={rowIndex % 2 === 1 ? "bg-paper/80" : "bg-paper-raised"}>
                {table.columns.map((column, index) => (
                  <td
                    key={column.key}
                    className={`border-t border-line px-3 py-2.5 align-top leading-snug ${index === 0 ? "font-medium whitespace-nowrap text-ink" : "text-ink-soft"}`}
                  >
                    {row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
