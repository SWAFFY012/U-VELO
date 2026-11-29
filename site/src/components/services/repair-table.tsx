import type { RepairGroup } from "@/data/repair";

export function RepairTable({ group }: { group: RepairGroup }) {
  return (
    <ul className="divide-y divide-graphite-700 border-y border-graphite-700">
      {group.items.map((item) => (
        <li key={item.name} className="py-4 text-chalk">{item.name}</li>
      ))}
    </ul>
  );
}
