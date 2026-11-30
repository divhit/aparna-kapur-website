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

export const HPI_RELEASE = "October 2026";
export const HPI_SOURCE =
  "Greater Vancouver REALTORS® • MLS® HPI Benchmark Summary • October 2026";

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
    composite: { price: 1399900, yoy: -7.1, mom: -1.5 },
    detached: { price: 3249300, yoy: -7.0, mom: -6.1 },
    townhouse: { price: 1427000, yoy: -12.2, mom: -3.6 },
    apartment: { price: 977200, yoy: -3.9, mom: -0.5 },
  },
  "marpole": {
    subArea: "Marpole",
    composite: { price: 1071800, yoy: -7.3, mom: 1.0 },
    detached: { price: 1930100, yoy: -13.8, mom: 1.8 },
    townhouse: { price: 1349200, yoy: -13.7, mom: -4.9 },
    apartment: { price: 669400, yoy: -4.7, mom: -1.0 },
  },
  "south-cambie": {
    subArea: "South Cambie",
    composite: { price: 1392900, yoy: -3.2, mom: -2.3 },
    detached: { price: 4010200, yoy: -8.3, mom: -6.5 },
    townhouse: { price: 1330600, yoy: -10.7, mom: -3.8 },
    apartment: { price: 1028200, yoy: -2.2, mom: 1.3 },
  },
  "riley-park": {
    subArea: "Main",
    composite: { price: 1582900, yoy: -2.5, mom: -3.3 },
    detached: { price: 1973300, yoy: -3.6, mom: -4.1 },
    townhouse: { price: 1082700, yoy: -10.9, mom: -0.2 },
    apartment: { price: 982200, yoy: -0.5, mom: 3.8 },
  },
  "kerrisdale": {
    subArea: "Kerrisdale",
    composite: { price: 1923800, yoy: -8.6, mom: 1.1 },
    detached: { price: 2876200, yoy: -16.6, mom: 2.0 },
    townhouse: { price: 1453700, yoy: -11.2, mom: -3.6 },
    apartment: { price: 955100, yoy: -6.1, mom: -1.1 },
  },
  "cambie-corridor": {
    subArea: "Cambie",
    composite: { price: 1472000, yoy: -4.6, mom: -0.3 },
    detached: { price: 2471600, yoy: -11.1, mom: 0.5 },
    townhouse: { price: 1512100, yoy: -12.1, mom: -4.0 },
    apartment: { price: 1004500, yoy: -3.2, mom: -0.3 },
  },
  "kitsilano": {
    subArea: "Kitsilano",
    composite: { price: 1244400, yoy: -6.7, mom: -2.5 },
    detached: { price: 2403000, yoy: -8.5, mom: -5.2 },
    townhouse: { price: 1205400, yoy: -3.0, mom: 0.9 },
    apartment: { price: 683100, yoy: -7.0, mom: -1.9 },
  },
  "ubc": {
    subArea: "University VW",
    composite: { price: 1093400, yoy: -4.8, mom: -1.5 },
    detached: { price: 2080000, yoy: -11.5, mom: -0.6 },
    townhouse: { price: 1494100, yoy: -12.0, mom: -4.2 },
    apartment: { price: 955700, yoy: -3.4, mom: -1.6 },
  },
  "arbutus-ridge": {
    subArea: "Arbutus",
    composite: { price: 2999200, yoy: -9.3, mom: -0.1 },
    detached: { price: 3061300, yoy: -9.6, mom: -0.1 },
  },
  "dunbar-southlands": {
    subArea: "Dunbar",
    composite: { price: 2411500, yoy: -9.1, mom: -4.8 },
    detached: { price: 2616100, yoy: -8.4, mom: -4.4 },
    apartment: { price: 932900, yoy: -6.2, mom: -3.2 },
  },
  "shaughnessy": {
    subArea: "Shaughnessy",
    composite: { price: 3592300, yoy: -10.0, mom: -0.7 },
    detached: { price: 4439700, yoy: -7.5, mom: 0.0 },
    townhouse: { price: 1676600, yoy: -10.8, mom: -2.7 },
    apartment: { price: 988200, yoy: -9.5, mom: -0.4 },
  },
  "west-point-grey": {
    subArea: "Point Grey",
    composite: { price: 2332000, yoy: -2.2, mom: 2.1 },
    detached: { price: 2812700, yoy: -0.7, mom: 2.6 },
    townhouse: { price: 1167400, yoy: -10.0, mom: -2.8 },
    apartment: { price: 698100, yoy: -8.4, mom: -2.6 },
  },
  "grandview-woodland": {
    subArea: "Grandview Woodland",
    composite: { price: 1312400, yoy: -5.0, mom: -0.1 },
    detached: { price: 1619800, yoy: -9.0, mom: -1.1 },
    townhouse: { price: 1293500, yoy: -1.4, mom: 12.7 },
    apartment: { price: 579900, yoy: -6.8, mom: -1.1 },
  },
  "hastings-sunrise": {
    subArea: "Hastings Sunrise",
    composite: { price: 1355200, yoy: -2.7, mom: 2.7 },
    detached: { price: 1576000, yoy: -4.1, mom: 3.1 },
    apartment: { price: 487400, yoy: -5.3, mom: -0.7 },
  },
  "kensington-cedar-cottage": {
    subArea: "Knight",
    composite: { price: 1377200, yoy: -4.6, mom: -0.7 },
    detached: { price: 1545000, yoy: -8.3, mom: -0.5 },
    townhouse: { price: 1174600, yoy: -10.1, mom: -4.5 },
    apartment: { price: 680200, yoy: -0.4, mom: 1.1 },
  },
  "downtown": {
    subArea: "Downtown VW",
    composite: { price: 607800, yoy: -5.0, mom: -1.7 },
    townhouse: { price: 1108800, yoy: 7.6, mom: 3.6 },
    apartment: { price: 598200, yoy: -5.6, mom: -2.0 },
  },
  "fairview": {
    subArea: "Fairview VW",
    composite: { price: 851500, yoy: 2.9, mom: 1.6 },
    townhouse: { price: 995600, yoy: 1.1, mom: -0.8 },
    apartment: { price: 781700, yoy: 2.8, mom: 3.2 },
  },
  "west-end": {
    subArea: "West End VW",
    composite: { price: 615600, yoy: -2.8, mom: 0.1 },
    townhouse: { price: 1185500, yoy: 9.4, mom: 7.3 },
    apartment: { price: 606500, yoy: -3.2, mom: -0.1 },
  },
  "mount-pleasant": {
    subArea: "Mount Pleasant VE",
    composite: { price: 824600, yoy: -3.2, mom: 1.5 },
    detached: { price: 1621900, yoy: -15.5, mom: 0.6 },
    townhouse: { price: 1082200, yoy: 8.0, mom: 3.2 },
    apartment: { price: 679700, yoy: 0.7, mom: 2.1 },
  },
  "killarney": {
    subArea: "Killarney VE",
    composite: { price: 1483800, yoy: -6.8, mom: 1.7 },
    detached: { price: 1636000, yoy: -9.0, mom: 0.2 },
    townhouse: { price: 879900, yoy: -0.6, mom: 13.1 },
    apartment: { price: 522600, yoy: -6.9, mom: -0.5 },
  },
  "renfrew-collingwood": {
    subArea: "Collingwood VE",
    composite: { price: 829000, yoy: -4.7, mom: 0.9 },
    detached: { price: 1471100, yoy: -10.5, mom: -1.0 },
    townhouse: { price: 920200, yoy: -1.9, mom: 12.1 },
    apartment: { price: 492500, yoy: -9.3, mom: -1.2 },
  },
  "sunset": {
    subArea: "South Vancouver",
    composite: { price: 1472800, yoy: -3.7, mom: 4.1 },
    detached: { price: 1566300, yoy: -4.4, mom: 2.6 },
    apartment: { price: 519700, yoy: -8.1, mom: -0.5 },
  },
  "victoria-fraserview": {
    subArea: "Fraserview VE",
    composite: { price: 1929600, yoy: -5.1, mom: 3.9 },
    detached: { price: 1919000, yoy: -5.0, mom: 2.0 },
  },
  "strathcona": {
    subArea: "Strathcona",
    composite: { price: 821100, yoy: 1.0, mom: 2.5 },
    detached: { price: 1412000, yoy: -14.3, mom: 0.5 },
    townhouse: { price: 922600, yoy: 8.5, mom: 2.0 },
    apartment: { price: 672000, yoy: 0.7, mom: 1.4 },
  },
};

/** Region-wide benchmarks for the same release, for "versus the city" context. */
export const REGION_BENCHMARKS: Record<"composite" | PropertyType, Benchmark> = {
  composite: { price: 1068600, yoy: -5.2, mom: -0.7 },
  detached: { price: 1775200, yoy: -7.0, mom: -0.5 },
  townhouse: { price: 1006500, yoy: -5.5, mom: -1.0 },
  apartment: { price: 673400, yoy: -5.9, mom: -1.3 },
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
