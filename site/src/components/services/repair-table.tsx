import type { RepairGroup } from "@/data/repair";
import { formatPrice } from "@/lib/format";

export function RepairTable({ group }: { group: RepairGroup }) {
  return (
    <ul className="divide-y divide-graphite-700 border-y border-graphite-700">
      {group.items.map((item) => (
        <li key={item.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 py-3.5 text-chalk sm:gap-6">
          <span>{item.name}</span>
          {item.price === null ? (
            <span className="text-sm text-silver">Договорная</span>
          ) : (
            <span className="nums whitespace-nowrap text-right font-semibold text-amber">
              {item.from && "от "}{formatPrice(item.price)}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
