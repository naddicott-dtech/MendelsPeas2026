import { describe, expect, it } from "vitest";
import {
  aggregateCounts,
  colorHeightCounts,
  combineGametes,
  enumerateGametes,
  expectedDistribution,
  makeCoreStarters,
  makeHonorsFounders,
  makeSeed,
  MAX_OFFSPRING,
  phenotype,
  randomGamete,
  sampleCross,
  seededRng,
  seedLabel,
  type AllelePair,
  type Seed,
} from "../src/genetics";

const genotypes: AllelePair[] = [
  [0, 0],
  [1, 0],
  [1, 1],
];
const heterozygote = () =>
  makeSeed({
    id: "heterozygote",
    chromosomes: [
      [1, 1],
      [0, 0],
    ],
    color: [1, 0],
  });
const tester = () =>
  makeSeed({ id: "tester", shape: [0, 0], color: [0, 0], height: [0, 0] });

it("color + height stays independent across RF settings while shape + height changes", () => {
  for (const rf of [0, 10, 27, 50]) {
    const expected = expectedDistribution(heterozygote(), tester(), { linked: true, rf });
    const thirdPair = colorHeightCounts(expected);
    for (const share of Object.values(thirdPair)) expect(share).toBeCloseTo(.25);
    expect(expected.shapeHeight["round-short"]).toBeCloseTo(rf / 200);
    const offspring = sampleCross(heterozygote(), tester(), 137, { linked: true, rf, rng: seededRng(71) });
    const counts = aggregateCounts(offspring);
    const derived = colorHeightCounts(JSON.parse(JSON.stringify(counts)));
    for (const [label, count] of Object.entries(derived)) {
      expect(count).toBe(offspring.filter(seed => {
        const p = phenotype(seed);
        return `${p.color}-${p.height}` === label;
      }).length);
    }
    expect(Object.values(derived).reduce((a, b) => a + b, 0)).toBe(137);
  }
});
function recessiveProbability(a: AllelePair, b: AllelePair): number {
  return (
    (a.filter((allele) => allele === 0).length *
      b.filter((allele) => allele === 0).length) /
    4
  );
}
function genotypeKey(seed: Seed): string {
  return `${seed.shape[0] + seed.shape[1]}:${seed.color[0] + seed.color[1]}`;
}

describe("independent shape and color inheritance", () => {
  // Every one of nine two-locus genotypes can cross with every other genotype,
  // including self-crosses. Oracle derives each recessive probability directly.
  for (const shapeA of genotypes)
    for (const colorA of genotypes) {
      for (const shapeB of genotypes)
        for (const colorB of genotypes) {
          it(`${shapeA}/${colorA} × ${shapeB}/${colorB} has the exact expected probabilities`, () => {
            const a = makeSeed({ shape: shapeA, color: colorA });
            const b = makeSeed({ shape: shapeB, color: colorB });
            const wrinkled = recessiveProbability(shapeA, shapeB);
            const green = recessiveProbability(colorA, colorB);
            expect(expectedDistribution(a, b).shapeColor).toEqual({
              "round-yellow": (1 - wrinkled) * (1 - green),
              "round-green": (1 - wrinkled) * green,
              "wrinkled-yellow": wrinkled * (1 - green),
              "wrinkled-green": wrinkled * green,
            });
          });
        }
    }

  it("starts with RRYy × rryy: all round, half yellow and half green", () => {
    const [a, b] = makeCoreStarters();
    expect(expectedDistribution(a, b).shapeColor).toEqual({
      "round-yellow": 0.5,
      "round-green": 0.5,
      "wrinkled-yellow": 0,
      "wrinkled-green": 0,
    });
    const offspring = sampleCross(a, b, 2000, {
      rng: seededRng(13),
      crossId: "initial",
    });
    expect(
      offspring.every((seed) => seed.shape[0] === 1 && seed.shape[1] === 0),
    ).toBe(true);
    expect(offspring.every((seed) => seed.color[1] === 0)).toBe(true);
    expect(
      aggregateCounts(offspring).color.yellow / offspring.length,
    ).toBeCloseTo(0.5, 1);
  });

  it("can reach all nine two-locus genotypes from a double-heterozygote self-cross", () => {
    const offspring = sampleCross(heterozygote(), heterozygote(), 4000, {
      rng: seededRng(91),
    });
    expect(new Set(offspring.map(genotypeKey)).size).toBe(9);
    const observed = aggregateCounts(offspring);
    const expected = expectedDistribution(heterozygote(), heterozygote());
    for (const bin of Object.keys(
      expected.shapeColor,
    ) as (keyof typeof expected.shapeColor)[]) {
      expect(
        Math.abs(
          observed.shapeColor[bin] / offspring.length -
            expected.shapeColor[bin],
        ),
      ).toBeLessThan(0.025);
    }
    expect(expected.shapeColor).toEqual({
      "round-yellow": 9 / 16,
      "round-green": 3 / 16,
      "wrinkled-yellow": 3 / 16,
      "wrinkled-green": 1 / 16,
    });
  });

  it("passes exactly one parental allele per trait over arbitrary crosses", () => {
    let parents = makeCoreStarters();
    const rng = seededRng(2026);
    for (let generation = 0; generation < 10; generation++) {
      const offspring = sampleCross(parents[0], parents[1], 80, {
        rng,
        crossId: `generation-${generation}`,
      });
      for (const child of offspring)
        for (const trait of ["shape", "color", "height"] as const) {
          expect(parents[0][trait]).toContain(child[trait][0]);
          expect(parents[1][trait]).toContain(child[trait][1]);
          expect(child.parentIds).toEqual([parents[0].id, parents[1].id]);
        }
      parents = [offspring[0], offspring[1]];
    }
  });
});

describe("linked shape and height, with independent color", () => {
  it("makes coupling-phase RrYyTt F1 from the honors founders", () => {
    const [a, b] = makeHonorsFounders();
    const children = sampleCross(a, b, 30, {
      rng: seededRng(1),
      linked: true,
      rf: 0,
    });
    for (const child of children) {
      expect(child.chromosomes).toEqual([
        [1, 1],
        [0, 0],
      ]);
      expect(child.shape).toEqual([1, 0]);
      expect(child.color).toEqual([1, 0]);
      expect(child.height).toEqual([1, 0]);
    }
  });

  it("RF=0 transmits only intact parental shape-height chromosomes", () => {
    expect(
      expectedDistribution(heterozygote(), tester(), { linked: true, rf: 0 })
        .shapeHeight,
    ).toEqual({
      "round-tall": 0.5,
      "round-short": 0,
      "wrinkled-tall": 0,
      "wrinkled-short": 0.5,
    });
    const kids = sampleCross(heterozygote(), tester(), 2000, {
      linked: true,
      rf: 0,
      rng: seededRng(2),
    });
    expect(
      kids.every(
        (child) => child.chromosomes[0][0] === child.chromosomes[0][1],
      ),
    ).toBe(true);
  });

  it("preserves repulsion phase, including after fertilization", () => {
    const repulsion = makeSeed({
      id: "repulsion",
      chromosomes: [
        [1, 0],
        [0, 1],
      ],
      color: [1, 0],
    });
    expect(
      expectedDistribution(repulsion, tester(), { linked: true, rf: 0 })
        .shapeHeight,
    ).toEqual({
      "round-tall": 0,
      "round-short": 0.5,
      "wrinkled-tall": 0.5,
      "wrinkled-short": 0,
    });
    const child = combineGametes(
      { shape: 1, color: 1, height: 0 },
      { shape: 0, color: 0, height: 1 },
      { id: "repulsion-child" },
    );
    expect(child.chromosomes).toEqual([
      [1, 0],
      [0, 1],
    ]);
    expect(
      enumerateGametes(child, { linked: true, rf: 0 }).every(
        ({ gamete }) => gamete.shape !== gamete.height,
      ),
    ).toBe(true);
  });

  it("RF=50 equals independent assortment in either phase", () => {
    const repulsion = makeSeed({
      chromosomes: [
        [1, 0],
        [0, 1],
      ],
      color: [1, 0],
    });
    for (const parent of [heterozygote(), repulsion]) {
      expect(
        expectedDistribution(parent, tester(), { linked: true, rf: 50 }),
      ).toEqual(expectedDistribution(parent, tester()));
      expect(
        expectedDistribution(parent, tester(), { linked: true, rf: 50 })
          .shapeHeight,
      ).toEqual({
        "round-tall": 0.25,
        "round-short": 0.25,
        "wrinkled-tall": 0.25,
        "wrinkled-short": 0.25,
      });
    }
  });

  it("RF=20 produces 40/40 parental and 10/10 recombinant gametes in a testcross", () => {
    const expected = expectedDistribution(heterozygote(), tester(), {
      linked: true,
      rf: 20,
    });
    expect(expected.shapeHeight["round-tall"]).toBeCloseTo(0.4);
    expect(expected.shapeHeight["wrinkled-short"]).toBeCloseTo(0.4);
    expect(expected.shapeHeight["round-short"]).toBeCloseTo(0.1);
    expect(expected.shapeHeight["wrinkled-tall"]).toBeCloseTo(0.1);
    const children = sampleCross(heterozygote(), tester(), 8000, {
      linked: true,
      rf: 20,
      rng: seededRng(234),
    });
    const counts = aggregateCounts(children);
    for (const bin of Object.keys(
      expected.shapeHeight,
    ) as (keyof typeof expected.shapeHeight)[]) {
      expect(
        Math.abs(
          counts.shapeHeight[bin] / children.length - expected.shapeHeight[bin],
        ),
      ).toBeLessThan(0.025);
    }
  });

  it("keeps color independent of each linked shape-height combination", () => {
    for (const rf of [0, 12, 50]) {
      const expected = expectedDistribution(heterozygote(), tester(), {
        linked: true,
        rf,
      });
      expect(expected.color.yellow).toBeCloseTo(0.5);
      for (const shape of ["round", "wrinkled"] as const)
        for (const height of ["tall", "short"] as const) {
          expect(expected.joint[`${shape}-yellow-${height}`]).toBeCloseTo(
            expected.shapeHeight[`${shape}-${height}`] / 2,
          );
          expect(expected.joint[`${shape}-green-${height}`]).toBeCloseTo(
            expected.shapeHeight[`${shape}-${height}`] / 2,
          );
        }
    }
  });
});

describe("reproducibility and model boundaries", () => {
  it("replays a seed exactly and assigns unique IDs and ancestry within each batch", () => {
    const [a, b] = makeCoreStarters();
    const first = sampleCross(a, b, 300, { rng: seededRng(42) });
    expect(first).toEqual(sampleCross(a, b, 300, { rng: seededRng(42) }));
    expect(first).not.toEqual(sampleCross(a, b, 300, { rng: seededRng(43) }));
    expect(new Set(first.map((seed) => seed.id)).size).toBe(first.length);
    expect(
      first.every(
        (seed) =>
          seed.parentIds?.[0] === a.id &&
          seed.parentIds?.[1] === b.id &&
          seed.crossId,
      ),
    ).toBe(true);
    const second = sampleCross(a, b, 300, {
      rng: seededRng(42),
      crossId: "batch-two",
    });
    expect(new Set([...first, ...second].map((seed) => seed.id)).size).toBe(
      600,
    );
  });

  it("retains phase through JSON persistence and freezes derived allele pairs", () => {
    const seed = heterozygote();
    expect(Object.isFrozen(seed)).toBe(true);
    expect(Object.isFrozen(seed.shape)).toBe(true);
    expect(Object.isFrozen(seed.chromosomes[0])).toBe(true);
    expect(
      enumerateGametes(JSON.parse(JSON.stringify(seed)), {
        linked: true,
        rf: 0,
      }),
    ).toEqual(enumerateGametes(seed, { linked: true, rf: 0 }));
    expect(() =>
      makeSeed({
        color: [0, 0],
        shape: [0, 1],
        chromosomes: [
          [1, 1],
          [0, 0],
        ],
      }),
    ).toThrow(/phase/);
    expect(() => enumerateGametes({ ...seed, height: [0, 0] })).toThrow(
      /phase/,
    );
  });

  it("labels visible traits without exposing hidden genotype", () => {
    expect(phenotype(heterozygote())).toEqual({
      shape: "round",
      color: "yellow",
      height: "tall",
    });
    expect(seedLabel(heterozygote())).toBe("round, yellow pea");
    expect(seedLabel(heterozygote(), true)).toBe("tall, round, yellow pea");
    expect(seedLabel(makeSeed({ shape: [1, 1], color: [1, 1] }))).toBe(
      seedLabel(heterozygote()),
    );
  });

  it("validates count, alleles, recombination bounds, and RNG output", () => {
    const [a, b] = makeCoreStarters();
    for (const rf of [-1, 51, NaN, Infinity])
      expect(() => enumerateGametes(a, { linked: true, rf })).toThrow();
    for (const count of [-1, 1.5, MAX_OFFSPRING + 1])
      expect(() => sampleCross(a, b, count)).toThrow();
    expect(sampleCross(a, b, 0)).toEqual([]);
    expect(() =>
      makeSeed({ color: [0, 2] as unknown as AllelePair }),
    ).toThrow();
    for (const value of [-1, 1, NaN])
      expect(() => randomGamete(a, { rng: () => value })).toThrow();
    expect(() => seededRng(NaN)).toThrow();
  });

  it("has complete zero-filled bins for an empty collection", () => {
    const counts = aggregateCounts([]);
    expect(counts.total).toBe(0);
    expect(Object.keys(counts.shapeColor)).toHaveLength(4);
    expect(Object.keys(counts.shapeHeight)).toHaveLength(4);
    expect(Object.keys(counts.joint)).toHaveLength(8);
    expect(Object.values(counts.joint).every((count) => count === 0)).toBe(
      true,
    );
  });
});
