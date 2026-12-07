import { describe, it, expect, vi, afterEach } from "vitest";
import {
  nextCollectableSeed,
  newSession,
  makeExperiment,
  coreSeeds,
  harvest,
  getExperiment,
  modelPercent,
  modelReady,
  modelFieldProblem,
  modelConsistent,
  modelNextStep,
  ordinaryPredictionReady,
  alleleCount,
  alleleIssue,
  upgradePrediction,
  predictionLines,
  emptyPrediction,
  reportText,
  loadSession,
  STORAGE_KEY,
} from "../src/state";
import { makeSeed, phenotype } from "../src/genetics";
function session() {
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  return { ...newSession(), rngSeed: 1579 };
}
afterEach(() => vi.unstubAllGlobals());
describe("lesson integrity", () => {
  it("caps guided collection at 300 through the shared harvest action without losing earlier evidence", () => {
    let s = session();
    s = harvest(s, getExperiment(s, "cross-2"), 10);
    const firstTen = s.experiments["cross-2"].offspring.slice();
    s = harvest(s, getExperiment(s, "cross-2"), 285);
    s = harvest(s, getExperiment(s, "cross-2"), 100);
    const e = s.experiments["cross-2"];
    expect(e.offspring).toHaveLength(300);
    expect(e.lastBatchSize).toBe(5);
    expect(e.offspring.slice(0, 10)).toEqual(firstTen);
    expect(harvest(s, e, 10)).toBe(s);
    expect(harvest(s, { ...e, phase: "fertilized" }, 100)).toBe(s);
    const legacy = { ...e, offspring: [...e.offspring, ...firstTen] };
    const older = { ...s, experiments: { ...s.experiments, "cross-2": legacy } };
    expect(harvest(older, legacy, 100)).toBe(older);
    expect(older.experiments["cross-2"].offspring).toHaveLength(310);
  });
  it("keeps larger samples available for custom and honors experiments", () => {
    for (const id of ["custom-1", "free-1", "honors-observe", "rf-extra-1"]) {
      const s = session();
      const e = makeExperiment(id, "Synthetic exploration", coreSeeds(), id.includes("honors") || id.startsWith("rf-"));
      expect(harvest(s, e, 500).experiments[id].offspring).toHaveLength(500);
    }
  });

  it("bounds exploration at 10,000 without truncating existing samples or disabling new experiments", () => {
    for (const id of ["custom-1", "explore-1", "honors-observe"]) {
      let s = session();
      const e = makeExperiment(id, "Synthetic exploration", coreSeeds(), id.startsWith("honors"));
      s = harvest(s, e, 6000);
      const earlier = s.experiments[id].offspring.slice();
      s = harvest(s, s.experiments[id], 3995);
      s = harvest(s, s.experiments[id], 500);
      expect(s.experiments[id].offspring).toHaveLength(10_000);
      expect(s.experiments[id].lastBatchSize).toBe(5);
      expect(s.experiments[id].offspring.slice(0, 6000)).toEqual(earlier);
      expect(harvest(s, s.experiments[id], 100)).toBe(s);
      const legacy = { ...s.experiments[id], offspring: [...s.experiments[id].offspring, ...earlier.slice(0, 5)] };
      const restored = { ...s, experiments: { ...s.experiments, [id]: legacy } };
      expect(harvest(restored, legacy, 100)).toBe(restored);
      expect(restored.experiments[id].offspring).toHaveLength(10_005);
      expect(harvest(s, makeExperiment("custom-2", "Another cross", coreSeeds()), 100).experiments["custom-2"].offspring).toHaveLength(100);
    }
  });

  it("collects same-looking offspring in observed order without choosing favorable hidden alleles", () => {
    const e = makeExperiment("self-yellow", "Yellow self", coreSeeds());
    const mixed = makeSeed({
      id: "mixed",
      shape: [1, 1],
      color: [1, 0],
      origin: e.title,
      crossId: e.id,
    });
    const pure = makeSeed({
      id: "pure",
      shape: [1, 1],
      color: [1, 1],
      origin: e.title,
      crossId: e.id,
    });
    e.offspring = [mixed, pure];
    expect(nextCollectableSeed(e, [], "round", "yellow")).toBe(mixed);
    expect(nextCollectableSeed(e, [mixed], "round", "yellow")).toBe(pure);
    expect(
      nextCollectableSeed(e, [mixed, pure], "round", "yellow"),
    ).toBeUndefined();
    expect(nextCollectableSeed(e, [], "wrinkled", "yellow")).toBeUndefined();
    expect(e.offspring).toEqual([mixed, pure]);
  });

  it("requires an explicit dominance hypothesis; no preselected correct answer", () => {
    const p = emptyPrediction();
    expect(p.shapeDominant).toBe("");
    expect(p.colorDominant).toBe("");
    expect(
      modelReady({
        ...p,
        leftShape: "Ww",
        rightShape: "ww",
        leftColor: "Gg",
        rightColor: "gg",
      }),
    ).toBe(false);
    expect(
      modelReady({
        ...p,
        shapeDominant: "wrinkled",
        colorDominant: "green",
        leftShape: "Ww",
        rightShape: "ww",
        leftColor: "Gg",
        rightColor: "gg",
      }),
    ).toBe(true);
  });
  it("interprets alternative dominance models consistently, including zero uppercase", () => {
    expect(modelPercent("Gg", "Gg", "green", "yellow")).toBe(25);
    expect(modelPercent("Yy", "Yy", "yellow", "yellow")).toBe(75);
    expect(modelPercent("gg", "gg", "green", "yellow")).toBe(100);
    expect(modelPercent("", "gg", "green", "yellow")).toBeNull();
  });
  it("catches one-copy entries without choosing the missing allele", () => {
    expect(alleleIssue("R", "R")).toBe("one-copy");
    expect(alleleCount("R", "R")).toBeNull();
    expect(alleleCount("RR", "R")).toBe(2);
    expect(alleleCount("Rr", "R")).toBe(1);
    expect(alleleCount("rR", "R")).toBe(1);
    expect(alleleCount("rr", "R")).toBe(0);
    expect(alleleCount(" R r ", "R")).toBe(1);
    expect(alleleIssue("RRR", "R")).toBe("copy-count");
  });
  it("checks the notation, not whether the proposed genotype matches the hidden plant", () => {
    const p = {
      ...emptyPrediction(),
      shapeDominant: "round",
      colorDominant: "yellow",
      leftShape: "RR",
      rightShape: "RR",
      leftColor: "YY",
      rightColor: "YY",
    };
    expect(modelReady(p)).toBe(true);
    expect(modelPercent("RR", "RR", "round", "round")).toBe(100);
    expect(modelReady({ ...p, leftShape: "1" })).toBe(false);
    expect(modelReady({ ...p, leftShape: "RY" })).toBe(false);
    expect(modelReady({ ...p, shapeDominant: "wrinkled" })).toBe(false);
    expect(alleleIssue("Ww", "R")).toBe("notation");
  });
  it("teaches mixed appearance initials without choosing a key or filling an allele", () => {
    for (const [trait, dominant, field, value, key] of [
      ["color", "green", "leftColor", "GY", "G/g"],
      ["color", "yellow", "rightColor", "yG", "Y/y"],
      ["shape", "round", "leftShape", "RW", "R/r"],
      ["shape", "wrinkled", "rightShape", "wR", "W/w"],
    ] as const) {
      const e = makeExperiment("cross-2", "Cross 2", coreSeeds());
      e.prediction = {
        ...emptyPrediction(),
        shapeDominant: "round",
        colorDominant: "yellow",
      };
      e.prediction[trait === "shape" ? "shapeDominant" : "colorDominant"] =
        dominant;
      e.prediction[field] = value;
      const before = JSON.stringify(e.prediction);
      const problem = modelFieldProblem(e, field);
      expect(problem?.kind).toBe("notation");
      expect(problem?.message).toContain("same " + trait + " gene");
      expect(problem?.action).toContain(key);
      expect(ordinaryPredictionReady(e)).toBe(false);
      expect(JSON.stringify(e.prediction)).toBe(before);
    }
  });
  it("flags R on a wrinkled parent immediately under a round-dominant key", () => {
    const e = makeExperiment("cross-2", "Cross 2", coreSeeds());
    e.prediction = {
      ...emptyPrediction(),
      shapeDominant: "round",
      colorDominant: "green",
      leftShape: "R",
      leftColor: "G",
      rightShape: "R",
      rightColor: "G",
    };
    expect(modelFieldProblem(e, "leftShape")?.kind).toBe("one-copy");
    expect(modelFieldProblem(e, "rightShape")?.kind).toBe("key-conflict");
    expect(modelFieldProblem(e, "rightShape")?.message).toContain(
      "R round; this parent is wrinkled",
    );
    expect(modelFieldProblem(e, "leftColor")?.kind).toBe("key-conflict");
    expect(modelFieldProblem(e, "rightColor")?.kind).toBe("one-copy");
    expect(ordinaryPredictionReady(e)).toBe(false);
  });
  it("reteaches complete dominance symmetrically under the student's chosen key", () => {
    for (const [trait, dominant, field, value, lower] of [
      ["shape", "round", "rightShape", "Rr", "r"],
      ["shape", "wrinkled", "leftShape", "Ww", "w"],
      ["color", "green", "leftColor", "Gg", "g"],
      ["color", "yellow", "rightColor", "Yy", "y"],
    ] as const) {
      const e = makeExperiment("cross-2", "Cross 2", coreSeeds());
      e.prediction = {
        ...emptyPrediction(),
        shapeDominant: "round",
        colorDominant: "yellow",
      };
      e.prediction[trait === "shape" ? "shapeDominant" : "colorDominant"] =
        dominant;
      e.prediction[field] = value;
      const problem = modelFieldProblem(e, field);
      expect(problem?.kind).toBe("key-conflict");
      expect(problem?.explanation).toContain("Under your key");
      expect(problem?.explanation).toContain(
        "two lowercase " + lower + " copies",
      );
      expect(e.prediction[field]).toBe(value);
    }
  });
  it("keeps internally consistent but scientifically wrong dominance hypotheses testable", () => {
    const e = makeExperiment("cross-2", "Cross 2", coreSeeds());
    e.prediction = {
      ...emptyPrediction(),
      shapeDominant: "wrinkled",
      colorDominant: "green",
      leftShape: "ww",
      leftColor: "gg",
      rightShape: "WW",
      rightColor: "GG",
    };
    expect(modelConsistent(e)).toBe(true);
    expect(ordinaryPredictionReady(e)).toBe(true);
    expect(modelPercent("ww", "WW", "wrinkled", "round")).toBe(0);
  });
  it("uses visible phenotype, not hidden genotype, to check consistency", () => {
    let s = session();
    s = harvest(s, getExperiment(s, "cross-1"), 100);
    const e = getExperiment(s, "cross-2");
    e.prediction = {
      ...emptyPrediction(),
      shapeDominant: "round",
      colorDominant: "yellow",
      leftShape: "RR",
      leftColor: "YY",
      rightShape: "rr",
      rightColor: "yy",
    };
    // Both homozygous claims for this hybrid are biologically wrong, but fit its appearance.
    expect(modelConsistent(e)).toBe(true);
    expect(ordinaryPredictionReady(e)).toBe(true);
    e.prediction.leftShape = "rr";
    expect(modelFieldProblem(e, "leftShape")?.kind).toBe("key-conflict");
  });
  it("does not infer a missing second recessive copy; gives a specific focus target", () => {
    const e = makeExperiment("cross-2", "Cross 2", coreSeeds());
    e.prediction = {
      ...emptyPrediction(),
      shapeDominant: "round",
      colorDominant: "yellow",
      leftShape: "r",
      leftColor: "Yy",
      rightShape: "rr",
      rightColor: "yy",
    };
    expect(modelFieldProblem(e, "leftShape")?.kind).toBe("one-copy");
    expect(modelNextStep(e)?.target).toBe("cross-2-left-shape");
    expect(modelNextStep(e)?.message).toContain("Add a second shape allele");
    e.prediction.leftShape = "RR";
    e.prediction.rightShape = "Rr";
    expect(modelNextStep(e)?.target).toBe("cross-2-right-shape");
    expect(modelNextStep(e)?.message).toContain("other parent");
  });
  it("migrates old dropdown records without interpreting newly typed digits as alleles", () => {
    const legacy = {
      ...emptyPrediction(),
      format: undefined,
      shapeDominant: "round",
      colorDominant: "yellow",
      leftShape: "1",
      rightShape: "0",
      leftColor: "1",
      rightColor: "0",
    };
    const upgraded = upgradePrediction(legacy);
    expect(upgraded.leftShape).toBe("Rr");
    expect(upgraded.rightShape).toBe("rr");
    expect(modelReady(upgraded)).toBe(true);
    expect(modelReady({ ...legacy, format: 2 })).toBe(false);
  });
  it("records a one-copy attempt separately from the student's completed hypothesis", () => {
    const p = {
      ...emptyPrediction(),
      shapeDominant: "round",
      colorDominant: "yellow",
      leftShape: "RR",
      rightShape: "rr",
      leftColor: "Yy",
      rightColor: "yy",
      attempts: [
        { field: "leftShape" as const, value: "R", issue: "one-copy" as const },
      ],
    };
    const lines = predictionLines(p).join("\n");
    expect(lines).toContain("Parent 1: RRYy");
    expect(lines).toContain(
      'Selected offspring shape = "R" (one copy entered)',
    );
    expect(lines).toContain("100% round");
  });
  it("wrong student predictions cannot alter biological results", () => {
    const s = session(),
      [a, b] = coreSeeds(),
      e = makeExperiment("cross-1", "Cross 1", [a, b]);
    const wrong = {
      ...e,
      prediction: {
        ...e.prediction,
        color: "0% yellow",
        shape: "0% round",
        shapeDominant: "wrinkled",
        colorDominant: "green",
      },
    };
    expect(harvest(s, e, 100).experiments["cross-1"].offspring).toEqual(
      harvest(s, wrong, 100).experiments["cross-1"].offspring,
    );
  });
  it("batches keep individual identity, genes, ancestry, and initial prediction", () => {
    const s = session(),
      e = getExperiment(s, "cross-1");
    e.firstPrediction = {
      ...e.prediction,
      color: "0% yellow",
      shape: "50% round",
    };
    const once = harvest(s, e, 100),
      twice = harvest(once, once.experiments["cross-1"], 100),
      all = twice.experiments["cross-1"].offspring;
    expect(new Set(all.map((p) => p.id)).size).toBe(200);
    expect(all.slice(0, 100)).toEqual(once.experiments["cross-1"].offspring);
    expect(twice.experiments["cross-1"].firstPrediction?.color).toBe(
      "0% yellow",
    );
    expect(twice.savedSeeds).toHaveLength(2);
    expect(
      twice.savedSeeds.every(
        (p) => p.parentIds?.join() === e.parents.map((x) => x.id).join(),
      ),
    ).toBe(true);
    const cross2 = getExperiment(twice, "cross-2"),
      cross3 = getExperiment(twice, "cross-3");
    expect(phenotype(cross2.parents[0]).color).toBe("yellow");
    expect(phenotype(cross3.parents[0]).color).toBe("green");
    expect(cross2.parents[0].crossId).toBe("cross-1");
    expect(cross2.parents[1].id).toBe(coreSeeds()[1].id);
  });
  it("linked RF exploration never changes the core garden or earlier samples", () => {
    let s = session();
    s = harvest(s, getExperiment(s, "cross-1"), 100);
    const core = s.experiments["cross-1"];
    const e = { ...getExperiment(s, "honors-investigate"), rf: 17 };
    const next = harvest(s, e, 500);
    expect(next.experiments["cross-1"]).toEqual(core);
    expect(next.experiments["honors-investigate"].rf).toBe(17);
    expect(next.experiments["honors-investigate"].offspring).toHaveLength(500);
    expect(core.parents[0].color).toEqual(coreSeeds()[0].color);
  });
  it("report preserves first predictions and explains missing work honestly", () => {
    let s = session();
    const e = getExperiment(s, "cross-1");
    e.firstPrediction = {
      ...e.prediction,
      color: "0% yellow",
      shape: "100% round",
    };
    s = harvest(s, e, 100);
    s.experiments["cross-1"].prediction.color = "50% yellow";
    s.firstInitial = { color: "green", reason: "I see green peas in shops." };
    s.initial.color = "yellow";
    s.firstNotes.final = "My earlier idea";
    s.notes.final = "My revised idea";
    const report = reportText(s);
    expect(report).toContain("Color dominance: green");
    expect(report).toContain("Color prediction: All green (100% green)");
    expect(report).toContain("Earlier response: My earlier idea");
    expect(report).toContain("My revised idea");
    expect(report).toContain("Core data collection: incomplete");
    expect(report).toContain("Offspring counted: 100");
  });
  it("storage can round-trip the full experiment without losing individual ancestry", () => {
    let s = session();
    s = harvest(s, getExperiment(s, "cross-1"), 100);
    vi.stubGlobal("localStorage", {
      getItem: (key: string) =>
        key === STORAGE_KEY ? JSON.stringify(s) : null,
    });
    expect(loadSession()).toEqual(s);
    vi.stubGlobal("localStorage", { getItem: () => "{broken" });
    expect(loadSession()).toBeNull();
  });
});
