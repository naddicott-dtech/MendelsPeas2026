import { describe, expect, it } from "vitest";
import { enumerateGametes, phenotype } from "../src/genetics";
import { honorsSeeds } from "../src/state";
import { examplePollen, exampleEgg, exampleOffspring, RecombinantScene } from "../src/RecombinantExample";
function nodes(v: any): any[] {
  if (!v || typeof v !== "object") return [];
  if (Array.isArray(v)) return v.flatMap(nodes);
  return [v, ...nodes(v.props?.children)];
}
describe("optional recombinant example follows the simulation's inheritance model", () => {
  it("uses a possible recombinant gamete and the tester's sole contribution", () => {
    const [hybrid, tester] = honorsSeeds();
    for (const rf of [1, 49]) {
      const gametes = enumerateGametes(hybrid, { linked: true, rf });
      const branch = gametes.find(({ gamete: g }) => g.shape === examplePollen.shape && g.color === examplePollen.color && g.height === examplePollen.height);
      expect(branch?.probability).toBeCloseTo(rf / 400);
    }
    const atZero = enumerateGametes(hybrid, { linked: true, rf: 0 });
    expect(atZero.filter(({ gamete: g }) => g.shape === examplePollen.shape && g.color === examplePollen.color && g.height === examplePollen.height).reduce((sum, g) => sum + g.probability, 0)).toBe(0);
    expect(enumerateGametes(tester, { linked: true, rf: 49 })).toEqual([{ gamete: exampleEgg, probability: 1 }]);
  });
  it("shows all four shape-height shares, matching the engine at low/high RF and both endpoints", () => {
    const [hybrid] = honorsSeeds();
    for (const rf of [0, 1, 49, 50]) {
      const shares = nodes(RecombinantScene({ step: 0, rf }))
        .filter(n => String(n.props?.class ?? "").startsWith("recombinant-possibility "))
        .map(n => nodes(n).find(child => child.type === "strong")!.props.children[0]);
      const gametes = enumerateGametes(hybrid, { linked: true, rf });
      const expected = [[1, 1], [1, 0], [0, 1], [0, 0]].map(([shape, height]) =>
        100 * gametes.filter(g => g.gamete.shape === shape && g.gamete.height === height).reduce((sum, g) => sum + g.probability, 0));
      expect(shares).toHaveLength(4);
      shares.forEach((share, i) => expect(share).toBeCloseTo(expected[i]));
      expect(shares.reduce((sum, share) => sum + share, 0)).toBeCloseTo(100);
    }
  });
  it("joins exactly one copy per gene from each gamete, with the corresponding recombinant phenotype", () => {
    expect(exampleOffspring.shape).toEqual([1, 0]);
    expect(exampleOffspring.color).toEqual([0, 0]);
    expect(exampleOffspring.height).toEqual([0, 0]);
    expect(phenotype(exampleOffspring)).toEqual({ shape: "round", color: "green", height: "short" });
    const pairs = nodes(RecombinantScene({ step: 2 })).filter(n => n.props?.class === "seed-alleles").map(n => n.props["aria-label"]);
    expect(pairs).toEqual(["Rr", "yy", "tt"]);
  });
});
