import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n/locales";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { centers, getRegionCounts } from "@/lib/data/centers";
import CentersFinder from "@/components/CentersFinder";
import SectionReveal from "@/components/ui/SectionReveal";

export default async function CentersPage({
  params,
}: PageProps<"/[locale]/centers">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const centersDict = dict.centers;

  const counts = getRegionCounts(centers);
  const regionNames = Object.keys(counts).sort((a, b) => a.localeCompare(b));
  const totalCenters = centers.length;
  const totalRegions = regionNames.length;

  return (
    <>
      <section className="relative overflow-hidden px-6 py-20 text-center sm:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[-120px] h-[500px] w-[500px] -translate-x-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, oklch(90% 0.06 70) 0%, transparent 72%)",
          }}
        />
        <SectionReveal className="relative">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent-from">
            {centersDict.eyebrow}
          </p>
          <h1 className="mx-auto mt-4 max-w-[18ch] font-heading text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
            {centersDict.title}
          </h1>
          <p className="mt-4 text-lg text-muted">
            {centersDict.subtitle
              .replace("{count}", String(totalCenters))
              .replace("{cityCount}", String(totalRegions))}
          </p>
        </SectionReveal>
      </section>

      <SectionReveal>
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-center text-[13px] uppercase tracking-[0.14em] text-accent-from">
            {centersDict.mapEyebrow}
          </p>
          <h2 className="mt-2 text-center font-heading text-2xl font-medium">
            {centersDict.mapHeading}
          </h2>
        </div>
        <CentersFinder
          regions={regionNames}
          counts={counts}
          centers={centers}
          dict={{
            allFilter: centersDict.allFilter,
            callButton: centersDict.callButton,
            emailButton: centersDict.emailButton,
            directionsButton: centersDict.directionsButton,
            emptyMessage: centersDict.emptyMessage,
            coordinatorLabel: centersDict.coordinatorLabel,
            mapCaption: centersDict.mapCaption,
            mapLoading: centersDict.mapLoading,
          }}
        />
      </SectionReveal>
    </>
  );
}
