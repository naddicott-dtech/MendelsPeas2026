import { afterEach, describe, expect, it, vi } from "vitest";
import { commitHonors, finishHonorsReview } from "../src/honorsInquiry";
import { checkRFTrial, harvestRFTrial, recombinantCount, requiredHonorsComplete, rfPredictions, startRFTrial, updateRFTrial } from "../src/rfExploration";
import { getExperiment, harvest, newSession, reportText, type Session } from "../src/state";
import { ChromosomeModel, linkageBandGap } from "../src/ChromosomeModel";
import { HonorsDecision } from "../src/HonorsDecision";
function complete(): Session {
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  let s: Session = { ...newSession(), rngSeed: 123, route: "honors" };
  s = harvest(s, getExperiment(s, "honors-observe"), 100);
  Object.assign(s.notes, { honorsPair: "shape-color", honorsEvidence: "I think color is linked." });
  s = commitHonors(s);
  Object.assign(s.notes, { honorsFinalPair: "shape-height", honorsReview: "The original combinations dominate; the tester reveals the hybrid's alleles." });
  s = finishHonorsReview(s);
  s = harvest(s, { ...getExperiment(s, "honors-investigate"), rf: 17 }, 500);
  Object.assign(s.notes, { honorsCompare: "A random sample varies.", honorsMap: "RF estimates recombinant contributions.",
    rfCount1: "40", rfCount2: "45", rfTotal: "500", rfResult: "17", rfClasses: "round-short,wrinkled-tall" });
  return s;
}
afterEach(() => vi.unstubAllGlobals());
const predict = rfPredictions[0][0];
function plantAndCollect(s: Session, n: number) {
  const id = s.rfExploration!.selectedId;
  s = updateRFTrial(s, id, t => ({ ...t, experiment: { ...t.experiment, firstPrediction: { ...t.experiment.prediction }, phase: "fertilized" } }));
  return harvestRFTrial(s, id, n);
}
// Walk VNodes without invoking child hooks. This checks the reveal boundary.
function nodes(v: any): any[] {
  if (!v || typeof v !== "object") return [];
  if (Array.isArray(v)) return v.flatMap(nodes);
  return [v, ...nodes(v.props?.children)];
}
describe("optional RF experiments", () => {
  it("requires completed honors work and accepts both RF endpoints", () => {
    const s = complete();
    expect(requiredHonorsComplete(s)).toBe(true);
    for (const rf of [0, 1, 10, 49, 50]) expect(startRFTrial(s, rf, predict).rfExploration?.trials[0].experiment.rf).toBe(rf);
    for (const rf of [-1, 51, NaN, 1.5]) expect(startRFTrial(s, rf, predict)).toBe(s);
    expect(startRFTrial(s, 20, "")).toBe(s);
    const incomplete = { ...s, notes: { ...s.notes, rfResult: "" } };
    expect(startRFTrial(incomplete, 20, predict)).toBe(incomplete);
    const undecided = { ...s, honorsDecision: undefined };
    expect(startRFTrial(undecided, 20, predict)).toBe(undecided);
  });
  it("preserves the exact report, required samples, original guesses, and notes through optional runs and reload", () => {
    const baseline = complete(), before = reportText(baseline);
    let s = startRFTrial(baseline, 0, predict);
    // Cannot harvest before planting/fertilization.
    expect(harvestRFTrial(s, "rf-extra-1", 500)).toBe(s);
    s = plantAndCollect(s, 500);
    const first = s.rfExploration!.trials[0];
    expect(first.experiment.offspring).toHaveLength(500);
    expect(recombinantCount(first.experiment)).toBe(0);
    s = startRFTrial(s, 50, rfPredictions[3][0]);
    s = plantAndCollect(s, 1000);
    expect(s.rfExploration!.trials[0]).toBe(first);
    const second = s.rfExploration!.trials[1].experiment;
    expect(second.id).not.toBe(first.experiment.id);
    expect(second.parents).toEqual(first.experiment.parents);
    expect(recombinantCount(second) / 1000).toBeGreaterThan(.4);
    expect(recombinantCount(second) / 1000).toBeLessThan(.6);
    expect(s.experiments).toBe(baseline.experiments);
    expect(s.notes).toBe(baseline.notes);
    expect(s.firstNotes).toBe(baseline.firstNotes);
    expect(s.honorsDecision).toBe(baseline.honorsDecision);
    expect(s.savedSeeds).toBe(baseline.savedSeeds);
    const restored: Session = JSON.parse(JSON.stringify(s));
    expect(restored.rfExploration).toEqual(s.rfExploration);
    expect(restored.rfExploration!.trials[1].experiment.firstPrediction?.reason).toBe(rfPredictions[3][0]);
    expect(reportText(restored)).toBe(before);
  });
  it("stops optional RF collection at the limit without losing the trial or its check", () => {
    let s = plantAndCollect(startRFTrial(complete(), 17, predict), 10_500);
    const id = s.rfExploration!.selectedId;
    expect(s.rfExploration!.trials[0].experiment.offspring).toHaveLength(10_000);
    s = updateRFTrial(s, id, trial => ({ ...trial, estimate: "17" }));
    s = checkRFTrial(s, id);
    const trial = s.rfExploration!.trials[0];
    expect(harvestRFTrial(s, id, 500)).toBe(s);
    expect(s.rfExploration!.trials[0]).toBe(trial);
    expect(trial.check).toBeDefined();
  });
  it("checks optional calculations against the sample, and invalidates feedback when more offspring arrive", () => {
    let s = plantAndCollect(startRFTrial(complete(), 17, predict), 500);
    const id = s.rfExploration!.selectedId;
    s = updateRFTrial(s, id, t => ({ ...t, estimate: "99" }));
    s = checkRFTrial(s, id);
    expect(s.rfExploration!.trials[0].check?.correct).toBe(false);
    const e = s.rfExploration!.trials[0].experiment;
    s = updateRFTrial(s, id, t => ({ ...t, estimate: (100 * recombinantCount(e) / e.offspring.length).toFixed(1) }));
    s = checkRFTrial(s, id);
    expect(s.rfExploration!.trials[0].check?.correct).toBe(true);
    s = harvestRFTrial(s, id, 10);
    expect(s.rfExploration!.trials[0].check).toBeUndefined();
    expect(s.rfExploration!.trials[0].experiment.offspring).toHaveLength(510);
  });
});
describe("post-discovery adaptive chromosomes", () => {
  it("retains readable band separation at 0–1%, with larger gaps at 49–50%", () => {
    expect(linkageBandGap(0)).toBeGreaterThanOrEqual(40);
    expect(linkageBandGap(49)).toBeGreaterThan(linkageBandGap(1) * 2);
    expect(linkageBandGap(50)).toBeLessThan(160);
    const letters = (rf: number) => nodes(ChromosomeModel({ rf })).filter(n => n.type === "text").map(n => [n.props.children, n.props.x, n.props.y]);
    const low = letters(1), high = letters(49);
    expect(low.map(l => l[0])).toEqual(["Y", "y", "R", "r", "T", "t"]);
    expect(low.slice(0, 4)).toEqual(high.slice(0, 4));
    expect(low[4][2]).toBeLessThan(high[4][2]);
    expect(high[4][2]).toBe(high[5][2]);
  });
  it("does not mount the chromosome diagram until the learner records the final linked pairing", () => {
    const s = complete();
    const render = (session: Session) => nodes(HonorsDecision({ session, setSession: () => {}, setNote: () => {}, onContinue: () => {} })).some(n => n.type === ChromosomeModel);
    expect(render({ ...s, honorsDecision: undefined })).toBe(false);
    expect(render({ ...s, honorsDecision: { ...s.honorsDecision!, review: undefined } })).toBe(false);
    expect(render(s)).toBe(true);
  });
});
