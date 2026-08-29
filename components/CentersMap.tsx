"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";
import type { Center } from "@/lib/data/centers";

// react-leaflet/leaflet touch `window` at module-evaluation time, which
// crashes Next's server build even behind a client-only render gate — the
// module itself must never be evaluated server-side. next/dynamic with
// ssr: false is the only thing that actually prevents that (this call is
// safe here since CentersMap.tsx is itself a Client Component). Defined at
// module scope so the component reference is stable across renders — doing
// this inside the component body would remount the map on every re-render.
const CentersMapInner = dynamic(
  () => import("@/components/CentersMapInner"),
  { ssr: false },
);

type Props = {
  centers: Center[];
  caption: string;
  loadingLabel: string;
  selectedSlNo: number | null;
};

export default function CentersMap({
  centers,
  caption,
  loadingLabel,
  selectedSlNo,
}: Props) {
  return (
    <div>
      <div className="centers-map relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-edge bg-card lg:aspect-[3/4]">
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center text-sm text-muted">
              {loadingLabel}
            </div>
          }
        >
          <CentersMapInner centers={centers} selectedSlNo={selectedSlNo} />
        </Suspense>
      </div>
      <p className="mt-3 text-center text-xs text-muted">{caption}</p>
    </div>
  );
}
