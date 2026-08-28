// One-time (re-run whenever centers.json changes) geocoding pass using
// OpenStreetMap's free Nominatim API. Not called at runtime or build time —
// the site stays fully static; this just refreshes the coordinates cache
// that CentersMapInner.tsx reads.
//
// Usage: node scripts/geocode-centers.mjs
//
// Respects Nominatim's usage policy: max 1 request/sec, descriptive
// User-Agent, results cached to disk so we never re-geocode unnecessarily.
//
// The raw `address` field is too noisy for Nominatim's free-text search
// (school names, "Near X" landmarks, stray punctuation routinely return
// zero matches). Instead this tries a cascade of cleaner queries derived
// from the `city` field (which is itself "LOCALITY DISTRICT", e.g.
// "MYLAPORE Chennai") plus a PIN-code fallback extracted from the address.

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const centersPath = path.join(__dirname, "..", "lib", "data", "centers.json");
const outputPath = path.join(
  __dirname,
  "..",
  "lib",
  "data",
  "centers-coords.json",
);

const USER_AGENT =
  "sahaja-yoga-tamilnadu-website/1.0 (https://github.com/karthik-zoro-96/sahaja-yoga-tamilnadu)";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function cleanCity(raw) {
  return raw
    .replace(/[/,.]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Splits "MYLAPORE Chennai" -> { locality: "MYLAPORE", district: "Chennai" }.
// Single-word values (e.g. "Tenkasi") have locality === district.
function splitCityField(raw) {
  const cleaned = cleanCity(raw);
  const words = cleaned.split(" ");
  if (words.length === 1) {
    return { locality: words[0], district: words[0] };
  }
  return {
    locality: words.slice(0, -1).join(" "),
    district: words[words.length - 1],
  };
}

function extractPincode(address) {
  const match = address?.match(/\b(\d{6})\b/);
  return match ? match[1] : null;
}

// Loose bounding box covering Tamil Nadu + Puducherry. Common Indian place
// names (Chetpet, Kuyavarpalayam, Poothurai, ...) collide with unrelated
// places elsewhere in the country — Nominatim's top-ranked result for a
// bare locality name is sometimes confidently wrong. Rejecting anything
// outside this box catches those rather than silently plotting a pin in
// Vellore/Madurai/Kanyakumari for an entry that should be somewhere else.
const TN_BOUNDS = { minLat: 7.8, maxLat: 13.7, minLng: 76.0, maxLng: 80.6 };

function inTamilNadu({ lat, lng }) {
  return (
    lat >= TN_BOUNDS.minLat &&
    lat <= TN_BOUNDS.maxLat &&
    lng >= TN_BOUNDS.minLng &&
    lng <= TN_BOUNDS.maxLng
  );
}

async function nominatimSearch(query) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=in&q=${encodeURIComponent(query)}`;
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) throw new Error(`Nominatim returned ${res.status}`);
  const results = await res.json();
  if (results.length === 0) return null;
  const point = {
    lat: parseFloat(results[0].lat),
    lng: parseFloat(results[0].lon),
  };
  if (!inTamilNadu(point)) return { outOfBounds: true, point };
  return point;
}

async function geocodeCenter(center) {
  const { locality, district } = splitCityField(center.city);
  const pincode = extractPincode(center.address);

  // Most specific first: locality+district beats locality-alone, which
  // beats district-alone. Using the entry's own district (Chennai,
  // Puducherry, Krishnagiri, ...) rather than hardcoding "Tamil Nadu"
  // matters — Puducherry is a separate union territory, and appending
  // ", Tamil Nadu" to a Puducherry-area query returned zero results.
  const candidateQueries = [
    locality !== district ? `${locality}, ${district}, India` : null,
    `${locality}, Tamil Nadu, India`,
    `${district}, Tamil Nadu, India`,
    pincode ? `${pincode}, India` : null,
  ].filter(Boolean);

  const rejected = [];
  for (const query of candidateQueries) {
    const outcome = await nominatimSearch(query);
    await sleep(1100); // Nominatim usage policy: max 1 request/second.
    if (outcome && outcome.outOfBounds) {
      rejected.push({ query, point: outcome.point });
      continue;
    }
    if (outcome) return { result: outcome, matchedQuery: query, rejected };
  }
  return { result: null, matchedQuery: null, rejected };
}

async function main() {
  const centers = JSON.parse(await readFile(centersPath, "utf-8"));

  let existing = {};
  try {
    existing = JSON.parse(await readFile(outputPath, "utf-8"));
  } catch {
    // No cache yet — starting fresh.
  }

  const coords = {};
  let geocoded = 0;
  let failed = 0;
  let skipped = 0;

  for (const center of centers) {
    const key = String(center.slNo);

    if (existing[key]) {
      coords[key] = existing[key];
      skipped++;
      continue;
    }

    const { result, matchedQuery, rejected } = await geocodeCenter(center);
    coords[key] = result;

    if (result) {
      geocoded++;
      console.log(
        `✓ #${key} (${center.city}) via "${matchedQuery}" → ${result.lat}, ${result.lng}`,
      );
    } else {
      failed++;
      console.warn(`✗ #${key} (${center.city}) — no in-bounds match on any query tried`);
    }
    if (rejected.length > 0) {
      for (const r of rejected) {
        console.warn(
          `  (rejected out-of-Tamil-Nadu match for "${r.query}": ${r.point.lat}, ${r.point.lng})`,
        );
      }
    }
  }

  await writeFile(outputPath, JSON.stringify(coords, null, 2) + "\n");

  console.log(
    `\nDone. ${geocoded} geocoded, ${failed} failed, ${skipped} already cached.`,
  );
  if (failed > 0) {
    console.log(
      "Entries that failed to geocode won't show a pin on the map. Re-run this script after fixing their city/address, or add coordinates manually to lib/data/centers-coords.json.",
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
