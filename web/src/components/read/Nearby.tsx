import Link from "next/link";

export function Nearby({
  label,
  note,
  items,
}: {
  label: string;
  note?: string;
  items: { href: string; title: string; detail?: string }[];
}) {
  if (!items.length) return null;
  return (
    <aside className="nearby mt-8 border-t border-line pt-5">
      <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">{label}</p>
      {note ? <p className="mt-1 text-sm text-ink-soft">{note}</p> : null}
      <ul className="mt-3 grid gap-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="focus-ring font-semibold text-pine hover:underline">
              {item.title}
            </Link>
            {item.detail ? <p className="text-sm text-ink-soft">{item.detail}</p> : null}
          </li>
        ))}
      </ul>
    </aside>
  );
}
