import type { Dragon, DragonStatus } from "./types";

export type StatusFilter = "all" | DragonStatus;
export const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "available", label: "Available" },
  { value: "adopted", label: "Adopted" },
];

export function parseStatus(value: unknown): StatusFilter {
  return value === "available" || value === "adopted" ? value : "all";
}

/** Search matches name or personality, case-insensitive. */
export function filterDragons(dragons: Dragon[], query: string, status: StatusFilter): Dragon[] {
  const q = query.trim().toLowerCase();
  return dragons.filter(
    (d) =>
      (status === "all" || d.status === status) &&
      (!q || d.name.toLowerCase().includes(q) || d.personality.toLowerCase().includes(q)),
  );
}
