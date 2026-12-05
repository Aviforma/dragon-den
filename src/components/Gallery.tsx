"use client";

import { useEffect, useMemo, useState } from "react";
import { DragonCard } from "./DragonCard";
import { filterDragons, STATUS_FILTERS, type StatusFilter } from "@/lib/filter";
import type { Dragon } from "@/lib/types";

interface Props {
  dragons: Dragon[];
  initialQuery: string;
  initialStatus: StatusFilter;
}

export function Gallery({ dragons, initialQuery, initialStatus }: Props) {
  const [query, setQuery] = useState(initialQuery);
  const [status, setStatus] = useState<StatusFilter>(initialStatus);
  const shown = useMemo(() => filterDragons(dragons, query, status), [dragons, query, status]);

  // Keep the URL in sync so a filtered view can be shared or bookmarked.
  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (status !== "all") params.set("status", status);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [query, status]);

  return (
    <>
      <div className="controls">
        <label className="visually-hidden" htmlFor="dragon-search">
          Search dragons
        </label>
        <input
          id="dragon-search"
          type="search"
          placeholder="Search by name or personality"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="filters" role="group" aria-label="Show">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              className={`btn${status === f.value ? " solid" : ""}`}
              aria-pressed={status === f.value}
              onClick={() => setStatus(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <p className="visually-hidden" aria-live="polite">
        {shown.length} {shown.length === 1 ? "dragon" : "dragons"} shown
      </p>
      {shown.length > 0 ? (
        <ul className="card-grid" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {shown.map((d) => (
            <DragonCard key={d.slug} dragon={d} />
          ))}
        </ul>
      ) : (
        <p className="empty">No dragons match that search. Try another name or personality.</p>
      )}
    </>
  );
}
