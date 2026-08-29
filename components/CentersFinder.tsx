"use client";

import { useMemo, useState } from "react";
import { getDirectionsUrl, type Center } from "@/lib/data/centers";
import CentersMap from "@/components/CentersMap";

type Dict = {
  allFilter: string;
  callButton: string;
  emailButton: string;
  directionsButton: string;
  emptyMessage: string;
  coordinatorLabel: string;
  mapCaption: string;
  mapLoading: string;
};

type Props = {
  regions: string[];
  counts: Record<string, number>;
  centers: Center[];
  dict: Dict;
};

export default function CentersFinder({
  regions,
  counts,
  centers,
  dict,
}: Props) {
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedSlNo, setSelectedSlNo] = useState<number | null>(null);

  const visible = useMemo(
    () =>
      selectedRegion === "all"
        ? centers
        : centers.filter((c) => c.region === selectedRegion),
    [selectedRegion, centers],
  );

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
        <div>
          <div className="sticky top-0 z-10 -mx-6 border-b border-edge bg-background/90 px-6 py-4 backdrop-blur-sm lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
            <div className="flex flex-wrap gap-2">
              <Pill
                label={dict.allFilter}
                count={centers.length}
                active={selectedRegion === "all"}
                onClick={() => setSelectedRegion("all")}
              />
              {regions.map((region) => (
                <Pill
                  key={region}
                  label={region}
                  count={counts[region]}
                  active={selectedRegion === region}
                  onClick={() => setSelectedRegion(region)}
                />
              ))}
            </div>
          </div>

          <div className="mt-6">
            {visible.length === 0 ? (
              <p className="py-12 text-center text-muted">
                {dict.emptyMessage}
              </p>
            ) : (
              <div className="flex flex-col gap-6">
                {visible.map((c) => (
                  <Card
                    key={c.slNo}
                    center={c}
                    dict={dict}
                    active={c.slNo === selectedSlNo}
                    onSelect={() => setSelectedSlNo(c.slNo)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:sticky lg:top-20">
          <CentersMap
            centers={visible}
            caption={dict.mapCaption}
            loadingLabel={dict.mapLoading}
            selectedSlNo={selectedSlNo}
          />
        </div>
      </div>
    </section>
  );
}

function Pill({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors " +
        (active
          ? "border-foreground bg-foreground text-background"
          : "border-edge text-foreground hover:border-accent-from hover:text-accent-from")
      }
    >
      {label}{" "}
      <span className={active ? "ml-1 opacity-70" : "ml-1 text-muted"}>
        · {count}
      </span>
    </button>
  );
}

function Card({
  center,
  dict,
  active,
  onSelect,
}: {
  center: Center;
  dict: Dict;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <article
      onClick={onSelect}
      className={
        "group cursor-pointer overflow-hidden rounded-2xl border bg-card transition-colors " +
        (active
          ? "border-accent-from"
          : "border-edge hover:border-accent-from")
      }
    >
      <div
        className="h-1 w-full"
        style={{
          background:
            "linear-gradient(to right, var(--accent-from), var(--accent-to))",
        }}
      />
      <div className="p-6">
        <div className="mb-3 flex items-start justify-between">
          <span className="font-mono text-xs tracking-wider text-muted">
            {String(center.slNo).padStart(2, "0")}
          </span>
          <span className="rounded-full border border-edge px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-muted">
            {center.city}
          </span>
        </div>
        <p className="text-base font-medium leading-relaxed text-foreground">
          {center.address}
        </p>
        <p className="mt-3 text-sm text-muted">
          <span className="opacity-70">{dict.coordinatorLabel} · </span>
          {center.coordinatorName}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href={`tel:${center.coordinatorMobile}`}
            onClick={(e) => e.stopPropagation()}
            className="rounded-full border border-edge px-4 py-2 text-sm text-foreground transition-colors hover:border-accent-from hover:text-accent-from"
          >
            {dict.callButton}
          </a>
          {center.coordinatorEmail.includes("@") && (
            <a
              href={`mailto:${center.coordinatorEmail}`}
              onClick={(e) => e.stopPropagation()}
              className="rounded-full border border-edge px-4 py-2 text-sm text-foreground transition-colors hover:border-accent-from hover:text-accent-from"
            >
              {dict.emailButton}
            </a>
          )}
          <a
            href={getDirectionsUrl(center.address)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="rounded-full border border-edge px-4 py-2 text-sm text-foreground transition-colors hover:border-accent-from hover:text-accent-from"
          >
            {dict.directionsButton} →
          </a>
        </div>
      </div>
    </article>
  );
}
