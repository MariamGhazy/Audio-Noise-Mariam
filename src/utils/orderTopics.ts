import type { BaseTopic as Topic } from "../components/Content";

export function orderTopics(list: Topic[], order?: string[]) {
  if (!order?.length) return list.slice();
  const map = new Map(list.map((t) => [t.id, t] as const));
  const ordered = order.map((id) => map.get(id)).filter(Boolean) as Topic[];
  const remaining = list.filter((t) => !order.includes(t.id));
  return [...ordered, ...remaining];
}
