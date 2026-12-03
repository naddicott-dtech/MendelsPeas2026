import { afterEach, describe, expect, it, vi } from "vitest";
import { canCommitHonors, commitHonors, finishHonorsReview, honorsReady } from "../src/honorsInquiry";
import { getExperiment, harvest, newSession, reportText, type Session } from "../src/state";
import { HonorsDecision } from "../src/HonorsDecision";
function fixture(n = 100): Session {
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  let s = { ...newSession(), rngSeed: 317 };
  s = harvest(s, getExperiment(s, "honors-observe"), n);
  s.notes.honorsPair = "shape-color";
  s.notes.honorsEvidence = "I think the yellow combinations are linked because of the counts.";
  return s;
}
afterEach(() => vi.unstubAllGlobals());
// Only expand the unrevealed pure component; after reveal Help uses hooks.
function text(value: any): string {
  if (value == null || typeof value === "boolean") return "";
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (Array.isArray(value)) return value.map(text).join(" ");
  if (typeof value.type === "function") return text(value.type(value.props));
  return text(value.props?.children);
}
describe("honors evidence before answer", () => {
  it("requires a sample, explicit choice, and evidence before revealing", () => {
    const s = fixture(10);
    expect(commitHonors(s)).toBe(s);
    const full = fixture();
    for (const value of ["", "unknown", "toString"]) {
      full.notes.honorsPair = value;
      expect(canCommitHonors(full)).toBe(false);
    }
    full.notes.honorsPair = "neither";
    full.notes.honorsEvidence = "idk";
    expect(commitHonors(full)).toBe(full);
  });
  it("accepts a wrong first choice and preserves it and its exact sample", () => {
    const s = commitHonors(fixture());
    expect(s.honorsDecision?.pair).toBe("shape-color");
    expect(honorsReady(s)).toBe(false);
    const later = harvest(s, getExperiment(s, "honors-observe"), 500);
    later.notes.honorsPair = "shape-height";
    expect(commitHonors(later)).toBe(later);
    expect(later.honorsDecision).toBe(s.honorsDecision);
    expect(later.honorsDecision?.counts.total).toBe(100);
    expect(later.experiments["honors-observe"].offspring.length).toBe(600);
  });
  it("unlocks RF only after a supported final pairing and explanation", () => {
    let s = commitHonors(fixture());
    s.notes.honorsReview = "The height pairs are uneven; the tester does not mask the hybrid.";
    s.notes.honorsFinalPair = "both";
    expect(finishHonorsReview(s)).toBe(s);
    s.notes.honorsFinalPair = "shape-height";
    const explanation = s.notes.honorsReview;
    s.notes.honorsReview = "";
    expect(finishHonorsReview(s)).toBe(s);
    s.notes.honorsReview = explanation;
    s = finishHonorsReview(s);
    expect(honorsReady(s)).toBe(true);
    s.notes.honorsReview = "Replaced!";
    expect(finishHonorsReview(s)).toBe(s);
    expect(s.honorsDecision?.review?.explanation).toBe(explanation);
    expect(reportText(s)).toContain("Revised choice: Shape + height");
    expect(reportText(s)).toContain("First recorded choice: Shape + color");
  });
  it("records a correct first choice as kept and survives a saved-session round trip", () => {
    let s = fixture();
    s.notes.honorsPair = "shape-height";
    s = commitHonors(s);
    s.notes.honorsFinalPair = "shape-height";
    s.notes.honorsReview = "I keep the choice: the original height combinations dominate and the tester reveals the hybrid's contribution.";
    s = finishHonorsReview(s);
    const restored: Session = JSON.parse(JSON.stringify(s));
    expect(honorsReady(restored)).toBe(true);
    expect(restored.honorsDecision).toEqual(s.honorsDecision);
    expect(reportText(restored)).toContain("Kept choice: Shape + height");
  });
  it("does not allow old RF work to skip the new decision or discard old work", () => {
    let s = fixture();
    s = harvest(s, getExperiment(s, "honors-investigate"), 500);
    const previous = s.experiments["honors-investigate"];
    expect(honorsReady(s)).toBe(false);
    s = commitHonors(s);
    expect(s.honorsDecision?.priorRfWork).toBe(true);
    expect(s.experiments["honors-investigate"]).toBe(previous);
    expect(honorsReady(s)).toBe(false);
  });
  it("does not render the answer or crossing-over help before committing", () => {
    const s = fixture();
    const rendered = text(HonorsDecision({session:s, setSession:()=>{}, setNote:()=>{}, onContinue:()=>{}}));
    expect(rendered).toContain("Shape + color");
    expect(rendered).toContain("Shape + height");
    expect(rendered).not.toContain("shape + height are linked");
    expect(rendered).not.toContain("See chromosomes and crossing over");
    expect(rendered).not.toContain("10%");
    expect(rendered).not.toContain("RF setting");
  });
  it("keeps generated report answers and hidden RF out until the checkpoints", () => {
    let s = fixture();
    s.route = "honors";
    let report = reportText(s);
    expect(report).not.toContain("RF setting:");
    expect(report).not.toContain("linked by design");
    expect(report).not.toContain("shape + height are linked");
    expect(report).not.toContain("RF WORK");
    s = commitHonors(s);
    report = reportText(s);
    expect(report).toContain("Explanation shown after committing");
    expect(report).not.toContain("RF setting:");
    s.notes.honorsFinalPair = "shape-height";
    s.notes.honorsReview = "The original height combinations are common and the tester reveals the hybrid's contribution.";
    s = finishHonorsReview(s);
    report = reportText(s);
    expect(report).toContain("RF setting: 10%");
    expect(report).toContain("RF WORK");
  });
});
