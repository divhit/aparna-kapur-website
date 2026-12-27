/**
 * Greater Vancouver REALTORS® MLS® HPI benchmarks by sub-area and property
 * type, from the GVR HPI Benchmark Summary workbook.
 *
 * Generated from the members' portal release, not transcribed by hand. Every
 * sub-area mapping below was verified by matching the previous month's
 * workbook against the values already in  — all 24 agreed on
 * both benchmark and year-over-year, so no mapping is a guess.
 *
 * A property type is absent where GVR publishes no benchmark for it: the
 * sample is too thin to be meaningful (there is no detached benchmark for
 * Downtown, the West End or Fairview, and no townhouse benchmark for Arbutus
 * Ridge). Absent means absent — never interpolate a figure into the gap, and
 * never publish a page that would have to.
 */

export const HPI_RELEASE = "November 2026";
export const HPI_SOURCE =
  "Greater Vancouver REALTORS® • MLS® HPI Benchmark Summary • November 2026";

export type PropertyType = "detached" | "townhouse" | "apartment";

export type Benchmark = {
  /** Benchmark price in dollars. */
  price: number;
  /** Percentage change over one year. */
  yoy: number;
  /** Percentage change over one month. */
  mom: number;
};

export type AreaBenchmarks = {
  /** The GVR sub-area these figures are published under. */
  subArea: string;
  composite: Benchmark;
} & Partial<Record<PropertyType, Benchmark>>;

export const AREA_BENCHMARKS: Record<string, AreaBenchmarks> = {
  "oakridge": {
    subArea: "Oakridge VW",
    composite: { price: 1374700, yoy: -7.8, mom: -1.8 },
    detached: { price: 2861900, yoy: -15.9, mom: -11.9 },
    townhouse: { price: 1463400, yoy: -10.7, mom: 2.6 },
    apartment: { price: 916100, yoy: -7.9, mom: -6.3 },
  },
  "marpole": {
    subArea: "Marpole",
    composite: { price: 1035500, yoy: -9.2, mom: -3.4 },
    detached: { price: 1872300, yoy: -14.6, mom: -3.0 },
    townhouse: { price: 1372200, yoy: -11.5, mom: 1.7 },
    apartment: { price: 635800, yoy: -7.9, mom: -5.0 },
  },
  "south-cambie": {
    subArea: "South Cambie",
    composite: { price: 1367700, yoy: -5.5, mom: -1.8 },
    detached: { price: 4549400, yoy: 8.0, mom: 13.4 },
    townhouse: { price: 1408500, yoy: -7.3, mom: 5.9 },
    apartment: { price: 962600, yoy: -5.8, mom: -6.4 },
  },
  "riley-park": {
    subArea: "Main",
    composite: { price: 1676000, yoy: 4.2, mom: 5.9 },
    detached: { price: 2057600, yoy: 1.7, mom: 4.3 },
    townhouse: { price: 1105600, yoy: -7.8, mom: 2.1 },
    apartment: { price: 1013900, yoy: 4.5, mom: 3.2 },
  },
  "kerrisdale": {
    subArea: "Kerrisdale",
    composite: { price: 1769600, yoy: -14.7, mom: -8.0 },
    detached: { price: 2585900, yoy: -24.8, mom: -10.1 },
    townhouse: { price: 1452300, yoy: -12.4, mom: -0.1 },
    apartment: { price: 933700, yoy: -5.2, mom: -2.2 },
  },
  "cambie-corridor": {
    subArea: "Cambie",
    composite: { price: 1555700, yoy: 3.0, mom: 5.7 },
    detached: { price: 2855000, yoy: 6.3, mom: 15.5 },
    townhouse: { price: 1523900, yoy: -12.2, mom: 0.8 },
    apartment: { price: 965500, yoy: -4.3, mom: -3.9 },
  },
  "kitsilano": {
    subArea: "Kitsilano",
    composite: { price: 1252300, yoy: -6.5, mom: 0.6 },
    detached: { price: 2484200, yoy: -7.6, mom: 3.4 },
    townhouse: { price: 1193700, yoy: -3.6, mom: -1.0 },
    apartment: { price: 680400, yoy: -6.1, mom: -0.4 },
  },
  "ubc": {
    subArea: "University VW",
    composite: { price: 1037600, yoy: -8.2, mom: -5.1 },
    detached: { price: 2191500, yoy: -2.0, mom: 5.4 },
    townhouse: { price: 1497300, yoy: -13.2, mom: 0.2 },
    apartment: { price: 882600, yoy: -9.1, mom: -7.6 },
  },
  "arbutus-ridge": {
    subArea: "Arbutus",
    composite: { price: 3162900, yoy: -4.3, mom: 5.5 },
    detached: { price: 3208900, yoy: -4.9, mom: 4.8 },
  },
  "dunbar-southlands": {
    subArea: "Dunbar",
    composite: { price: 2319400, yoy: -13.6, mom: -3.8 },
    detached: { price: 2524900, yoy: -12.8, mom: -3.5 },
    apartment: { price: 917800, yoy: -3.7, mom: -1.6 },
  },
  "shaughnessy": {
    subArea: "Shaughnessy",
    composite: { price: 3918600, yoy: 2.5, mom: 9.1 },
    detached: { price: 4881300, yoy: 6.3, mom: 9.9 },
    townhouse: { price: 1691000, yoy: -11.2, mom: 0.9 },
    apartment: { price: 1010700, yoy: 0.7, mom: 2.3 },
  },
  "west-point-grey": {
    subArea: "Point Grey",
    composite: { price: 2327500, yoy: -2.8, mom: -0.2 },
    detached: { price: 2815000, yoy: -1.0, mom: 0.1 },
    townhouse: { price: 1198200, yoy: -7.0, mom: 2.6 },
    apartment: { price: 684700, yoy: -6.9, mom: -1.9 },
  },
  "grandview-woodland": {
    subArea: "Grandview Woodland",
    composite: { price: 1109600, yoy: -19.1, mom: -15.5 },
    detached: { price: 1614900, yoy: -8.4, mom: -0.3 },
    townhouse: { price: 1237700, yoy: -7.9, mom: -4.3 },
    apartment: { price: 572900, yoy: -4.4, mom: -1.2 },
  },
  "hastings-sunrise": {
    subArea: "Hastings Sunrise",
    composite: { price: 1347200, yoy: -2.3, mom: -0.6 },
    detached: { price: 1630100, yoy: 1.7, mom: 3.4 },
    apartment: { price: 483400, yoy: -2.4, mom: -0.8 },
  },
  "kensington-cedar-cottage": {
    subArea: "Knight",
    composite: { price: 1345100, yoy: -5.3, mom: -2.3 },
    detached: { price: 1514100, yoy: -9.1, mom: -2.0 },
    townhouse: { price: 1191800, yoy: -10.5, mom: 1.5 },
    apartment: { price: 566100, yoy: -16.0, mom: -16.8 },
  },
  "downtown": {
    subArea: "Downtown VW",
    composite: { price: 607900, yoy: -4.8, mom: 0.0 },
    townhouse: { price: 973200, yoy: -3.7, mom: -12.2 },
    apartment: { price: 601100, yoy: -5.0, mom: 0.5 },
  },
  "fairview": {
    subArea: "Fairview VW",
    composite: { price: 833400, yoy: 0.1, mom: -2.1 },
    townhouse: { price: 999100, yoy: -0.7, mom: 0.4 },
    apartment: { price: 754500, yoy: -0.8, mom: -3.5 },
  },
  "west-end": {
    subArea: "West End VW",
    composite: { price: 597000, yoy: -6.0, mom: -3.0 },
    townhouse: { price: 1024000, yoy: -0.7, mom: -13.6 },
    apartment: { price: 590500, yoy: -6.1, mom: -2.6 },
  },
  "mount-pleasant": {
    subArea: "Mount Pleasant VE",
    composite: { price: 819100, yoy: -2.3, mom: -0.7 },
    detached: { price: 1727500, yoy: -9.7, mom: 6.5 },
    townhouse: { price: 970400, yoy: -2.9, mom: -10.3 },
    apartment: { price: 670300, yoy: 0.3, mom: -1.4 },
  },
  "killarney": {
    subArea: "Killarney VE",
    composite: { price: 1406100, yoy: -11.0, mom: -5.2 },
    detached: { price: 1581700, yoy: -10.8, mom: -3.3 },
    townhouse: { price: 845700, yoy: -7.7, mom: -3.9 },
    apartment: { price: 506200, yoy: -10.0, mom: -3.1 },
  },
  "renfrew-collingwood": {
    subArea: "Collingwood VE",
    composite: { price: 823800, yoy: -5.6, mom: -0.6 },
    detached: { price: 1460300, yoy: -8.7, mom: -0.7 },
    townhouse: { price: 887700, yoy: -6.5, mom: -3.5 },
    apartment: { price: 497500, yoy: -7.6, mom: 1.0 },
  },
  "sunset": {
    subArea: "South Vancouver",
    composite: { price: 1402300, yoy: -6.7, mom: -4.8 },
    detached: { price: 1505800, yoy: -8.0, mom: -3.9 },
    apartment: { price: 500100, yoy: -10.5, mom: -3.8 },
  },
  "victoria-fraserview": {
    subArea: "Fraserview VE",
    composite: { price: 1792100, yoy: -9.7, mom: -7.1 },
    detached: { price: 1784100, yoy: -9.9, mom: -7.0 },
  },
  "strathcona": {
    subArea: "Strathcona",
    composite: { price: 809600, yoy: 0.7, mom: -1.4 },
    detached: { price: 1491000, yoy: -8.5, mom: 5.6 },
    townhouse: { price: 840000, yoy: -0.8, mom: -9.0 },
    apartment: { price: 654400, yoy: 0.2, mom: -2.6 },
  },
};

/** Region-wide benchmarks for the same release, for "versus the city" context. */
export const REGION_BENCHMARKS: Record<"composite" | PropertyType, Benchmark> = {
  composite: { price: 1055300, yoy: -5.6, mom: -0.6 },
  detached: { price: 1767800, yoy: -6.7, mom: -0.1 },
  townhouse: { price: 986000, yoy: -6.8, mom: -1.4 },
  apartment: { price: 663600, yoy: -6.7, mom: -1.1 },
};

/** Format a benchmark the way the site writes prices. */
export function formatPrice(price: number): string {
  return price >= 1_000_000
    ? `$${(price / 1_000_000).toFixed(2)}M`
    : `$${Math.round(price / 1000)}K`;
}

/** Every (area, property type) pair GVR actually publishes a benchmark for. */
export function publishedCombinations(): { slug: string; type: PropertyType }[] {
  const types: PropertyType[] = ["detached", "townhouse", "apartment"];
  return Object.entries(AREA_BENCHMARKS).flatMap(([slug, area]) =>
    types.filter((type) => area[type]).map((type) => ({ slug, type })),
  );
}
