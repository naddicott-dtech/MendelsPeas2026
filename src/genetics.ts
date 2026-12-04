/** A deliberately bounded Mendelian model: complete dominance, no selection. */
export type Allele = 0 | 1;
export type AllelePair = readonly [Allele, Allele];
/** One homolog carries a shape allele followed by a height allele. */
export type Chromosome = readonly [Allele, Allele];
export type Chromosomes = readonly [Chromosome, Chromosome];
export type Rng = () => number;

export interface Seed {
  readonly id: string;
  readonly shape: AllelePair;
  readonly color: AllelePair;
  readonly height: AllelePair;
  readonly chromosomes: Chromosomes;
  readonly origin: string;
  readonly parentIds?: readonly [string, string];
  readonly crossId?: string;
}

export interface SeedInput {
  id?: string;
  shape?: AllelePair;
  color: AllelePair;
  height?: AllelePair;
  chromosomes?: Chromosomes;
  origin?: string;
  parentIds?: readonly [string, string];
  crossId?: string;
}

export interface GeneticsOptions {
  /** Shape and height are linked only in honors mode. Color is independent. */
  linked?: boolean;
  /** Recombination frequency in percent, from 0 through 50. */
  rf?: number;
}
export interface CrossOptions extends GeneticsOptions {
  rng?: Rng;
  crossId?: string;
}
export interface Gamete {
  readonly shape: Allele;
  readonly color: Allele;
  readonly height: Allele;
}
export interface WeightedGamete {
  readonly gamete: Gamete;
  readonly probability: number;
}

export type Shape = "round" | "wrinkled";
export type Color = "yellow" | "green";
export type Height = "tall" | "short";
export interface Phenotype {
  shape: Shape;
  color: Color;
  height: Height;
}
export type ShapeColorBin = `${Shape}-${Color}`;
export type ShapeHeightBin = `${Shape}-${Height}`;
export type ColorHeightBin = `${Color}-${Height}`;
export type JointBin = `${Shape}-${Color}-${Height}`;
export interface Counts {
  total: number;
  shape: Record<Shape, number>;
  color: Record<Color, number>;
  height: Record<Height, number>;
  shapeColor: Record<ShapeColorBin, number>;
  shapeHeight: Record<ShapeHeightBin, number>;
  joint: Record<JointBin, number>;
}

export const MAX_OFFSPRING = 10_000;

function pair(value: AllelePair, name: string): AllelePair {
  if (
    !Array.isArray(value) ||
    value.length !== 2 ||
    !value.every((a) => a === 0 || a === 1)
  ) {
    throw new Error(`${name} must contain exactly two alleles (0 or 1).`);
  }
  return Object.freeze([value[0], value[1]]) as AllelePair;
}

/** When supplying pairs, matching indexes specify the shape/height phase. */
export function makeSeed(input: SeedInput): Seed {
  const color = pair(input.color, "color");
  let chromosomes: Chromosomes;
  if (input.chromosomes) {
    if (input.chromosomes.length !== 2)
      throw new Error("Exactly two chromosomes are required.");
    chromosomes = Object.freeze([
      pair(input.chromosomes[0], "chromosome"),
      pair(input.chromosomes[1], "chromosome"),
    ]) as Chromosomes;
  } else {
    const shape = pair(input.shape ?? [0, 0], "shape");
    const height = pair(input.height ?? [1, 1], "height");
    chromosomes = Object.freeze([
      Object.freeze([shape[0], height[0]]),
      Object.freeze([shape[1], height[1]]),
    ]) as Chromosomes;
  }
  const shape = pair([chromosomes[0][0], chromosomes[1][0]], "shape");
  const height = pair([chromosomes[0][1], chromosomes[1][1]], "height");
  for (const [name, supplied, derived] of [
    ["shape", input.shape, shape],
    ["height", input.height, height],
  ] as const) {
    if (supplied) {
      pair(supplied, name);
      if (supplied[0] !== derived[0] || supplied[1] !== derived[1]) {
        throw new Error(`${name} alleles disagree with chromosome phase.`);
      }
    }
  }
  const origin = input.origin ?? "Created seed";
  // Callers creating distinct individuals should assign distinct IDs. Crosses do so.
  const id =
    input.id ?? `seed-${shape.join("")}-${color.join("")}-${height.join("")}`;
  return Object.freeze({
    id,
    shape,
    color,
    height,
    chromosomes,
    origin,
    ...(input.parentIds
      ? {
          parentIds: Object.freeze([...input.parentIds]) as readonly [
            string,
            string,
          ],
        }
      : {}),
    ...(input.crossId !== undefined ? { crossId: input.crossId } : {}),
  });
}

function checkedOptions(options: GeneticsOptions): {
  linked: boolean;
  r: number;
} {
  const rf = options.rf ?? 50;
  if (!Number.isFinite(rf) || rf < 0 || rf > 50) {
    throw new RangeError(
      "Recombination frequency must be between 0 and 50 percent.",
    );
  }
  return { linked: options.linked ?? false, r: rf / 100 };
}

function validateSeed(seed: Seed): void {
  pair(seed.color, "color");
  pair(seed.shape, "shape");
  pair(seed.height, "height");
  if (!seed.chromosomes || seed.chromosomes.length !== 2)
    throw new Error("Seed must retain chromosome phase.");
  seed.chromosomes.forEach((chromosome) => pair(chromosome, "chromosome"));
  for (const index of [0, 1] as const) {
    if (
      seed.shape[index] !== seed.chromosomes[index][0] ||
      seed.height[index] !== seed.chromosomes[index][1]
    ) {
      throw new Error("Seed alleles disagree with chromosome phase.");
    }
  }
}

/** Exact gamete probabilities; duplicate gametes are combined. */
export function enumerateGametes(
  seed: Seed,
  options: GeneticsOptions = {},
): WeightedGamete[] {
  validateSeed(seed);
  const { linked, r } = checkedOptions(options);
  const gametes = new Map<string, WeightedGamete>();
  for (const s of [0, 1] as const) {
    for (const h of [0, 1] as const) {
      const shapeHeightProbability = linked
        ? s === h
          ? (1 - r) / 2
          : r / 2
        : 1 / 4;
      for (const c of [0, 1] as const) {
        const probability = shapeHeightProbability / 2;
        if (probability === 0) continue;
        const gamete: Gamete = {
          shape: seed.chromosomes[s][0],
          color: seed.color[c],
          height: seed.chromosomes[h][1],
        };
        const key = `${gamete.shape}${gamete.color}${gamete.height}`;
        const previous = gametes.get(key);
        gametes.set(key, {
          gamete,
          probability: probability + (previous?.probability ?? 0),
        });
      }
    }
  }
  return [...gametes.values()];
}

function draw(rng: Rng): number {
  const value = rng();
  if (!Number.isFinite(value) || value < 0 || value >= 1)
    throw new RangeError("RNG must return a number in [0, 1).");
  return value;
}

function pickGamete(gametes: readonly WeightedGamete[], rng: Rng): Gamete {
  let value = draw(rng);
  for (const entry of gametes) {
    value -= entry.probability;
    if (value < 0) return entry.gamete;
  }
  return gametes[gametes.length - 1].gamete; // Floating-point rounding at the upper boundary.
}

export function randomGamete(seed: Seed, options: CrossOptions = {}): Gamete {
  return pickGamete(
    enumerateGametes(seed, options),
    options.rng ?? Math.random,
  );
}

export function combineGametes(
  a: Gamete,
  b: Gamete,
  metadata: {
    id: string;
    origin?: string;
    parentIds?: readonly [string, string];
    crossId?: string;
  },
): Seed {
  return makeSeed({
    ...metadata,
    color: [a.color, b.color],
    chromosomes: [
      [a.shape, a.height],
      [b.shape, b.height],
    ],
  });
}

export function sampleCross(
  a: Seed,
  b: Seed,
  count: number,
  options: CrossOptions = {},
): Seed[] {
  if (!Number.isInteger(count) || count < 0 || count > MAX_OFFSPRING) {
    throw new RangeError(
      `Offspring count must be an integer from 0 to ${MAX_OFFSPRING}.`,
    );
  }
  const gametesA = enumerateGametes(a, options);
  const gametesB = enumerateGametes(b, options);
  if (count === 0) return [];
  const rng = options.rng ?? Math.random;
  const crossId =
    options.crossId ??
    `cross-${a.id}-${b.id}-${Math.floor(draw(rng) * 0x100000000).toString(36)}`;
  return Array.from({ length: count }, (_, index) =>
    combineGametes(pickGamete(gametesA, rng), pickGamete(gametesB, rng), {
      id: `${crossId}-${index + 1}`,
      origin: "Cross offspring",
      parentIds: [a.id, b.id],
      crossId,
    }),
  );
}

export function phenotype(
  seed: Pick<Seed, "shape" | "color" | "height">,
): Phenotype {
  return {
    shape: seed.shape.includes(1) ? "round" : "wrinkled",
    color: seed.color.includes(1) ? "yellow" : "green",
    height: seed.height.includes(1) ? "tall" : "short",
  };
}

/** Student-facing description deliberately contains no genotype information. */
export function seedLabel(seed: Seed, includeHeight = false): string {
  const p = phenotype(seed);
  return `${includeHeight ? `${p.height}, ` : ""}${p.shape}, ${p.color} pea`;
}
export const labelSeed = seedLabel;

/** Derive the third pairing from the same sample, including older saved counts. */
export function colorHeightCounts(counts: Pick<Counts, "joint">): Record<ColorHeightBin, number> {
  return {
    "yellow-tall": counts.joint["round-yellow-tall"] + counts.joint["wrinkled-yellow-tall"],
    "yellow-short": counts.joint["round-yellow-short"] + counts.joint["wrinkled-yellow-short"],
    "green-tall": counts.joint["round-green-tall"] + counts.joint["wrinkled-green-tall"],
    "green-short": counts.joint["round-green-short"] + counts.joint["wrinkled-green-short"],
  };
}

function emptyCounts(): Counts {
  return {
    total: 0,
    shape: { round: 0, wrinkled: 0 },
    color: { yellow: 0, green: 0 },
    height: { tall: 0, short: 0 },
    shapeColor: {
      "round-yellow": 0,
      "round-green": 0,
      "wrinkled-yellow": 0,
      "wrinkled-green": 0,
    },
    shapeHeight: {
      "round-tall": 0,
      "round-short": 0,
      "wrinkled-tall": 0,
      "wrinkled-short": 0,
    },
    joint: {
      "round-yellow-tall": 0,
      "round-yellow-short": 0,
      "round-green-tall": 0,
      "round-green-short": 0,
      "wrinkled-yellow-tall": 0,
      "wrinkled-yellow-short": 0,
      "wrinkled-green-tall": 0,
      "wrinkled-green-short": 0,
    },
  };
}

function addPhenotype(counts: Counts, p: Phenotype, weight: number): void {
  counts.total += weight;
  counts.shape[p.shape] += weight;
  counts.color[p.color] += weight;
  counts.height[p.height] += weight;
  counts.shapeColor[`${p.shape}-${p.color}`] += weight;
  counts.shapeHeight[`${p.shape}-${p.height}`] += weight;
  counts.joint[`${p.shape}-${p.color}-${p.height}`] += weight;
}

export function aggregateCounts(seeds: readonly Seed[]): Counts {
  const counts = emptyCounts();
  seeds.forEach((seed) => addPhenotype(counts, phenotype(seed), 1));
  return counts;
}

/** Same bins as observed counts, with probabilities instead of numbers of peas. */
export function expectedDistribution(
  a: Seed,
  b: Seed,
  options: GeneticsOptions = {},
): Counts {
  const counts = emptyCounts();
  for (const ga of enumerateGametes(a, options)) {
    for (const gb of enumerateGametes(b, options)) {
      addPhenotype(
        counts,
        phenotype({
          shape: [ga.gamete.shape, gb.gamete.shape],
          color: [ga.gamete.color, gb.gamete.color],
          height: [ga.gamete.height, gb.gamete.height],
        }),
        ga.probability * gb.probability,
      );
    }
  }
  return counts;
}

/** Mulberry32: deterministic, local state; suitable for a classroom simulation. */
export function seededRng(seed: number): Rng {
  if (!Number.isFinite(seed))
    throw new RangeError("Random seed must be finite.");
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 0x100000000;
  };
}

export function makeCoreStarters(): [Seed, Seed] {
  return [
    makeSeed({
      id: "core-a",
      shape: [1, 1],
      color: [1, 0],
      origin: "Original round yellow starter",
    }),
    makeSeed({
      id: "core-b",
      shape: [0, 0],
      color: [0, 0],
      origin: "Original wrinkled green starter",
    }),
  ];
}

export function makeHonorsFounders(): [Seed, Seed] {
  return [
    makeSeed({
      id: "honors-a",
      chromosomes: [
        [1, 1],
        [1, 1],
      ],
      color: [1, 1],
      origin: "True-breeding round yellow tall founder",
    }),
    makeSeed({
      id: "honors-b",
      chromosomes: [
        [0, 0],
        [0, 0],
      ],
      color: [0, 0],
      origin: "True-breeding wrinkled green short founder",
    }),
  ];
}
