import { StudioCard } from "./StudioCard";
import type { Studio } from "@/types/studio";

export function StudioGrid({ studios, columns = 3 }: { studios: Studio[]; columns?: 2 | 3 }) {
  return (
    <ul className={columns === 3 ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3" : "grid gap-6 sm:grid-cols-2"}>
      {studios.map((s, i) => <li key={s.id}><StudioCard studio={s} priority={i < 3} /></li>)}
    </ul>
  );
}
