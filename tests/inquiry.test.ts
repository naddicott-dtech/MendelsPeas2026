import { afterEach, describe, expect, it, vi } from "vitest";
import {
  commitReview,
  debriefComplete,
  debriefModelChecked,
  finishDebrief,
  initialDebrief,
  starterModelFeedback,
  submitDebrief,
} from "../src/inquiry";
import {
  emptyPrediction,
  getExperiment,
  harvest,
  loadSession,
  newSession,
  reportText,
  STORAGE_KEY,
  type Prediction,
} from "../src/state";
function fixture() {
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  let s = { ...newSession(), rngSeed: 317 };
  for (const id of [
    "self-yellow",
    "self-green",
    "cross-1",
    "cross-2",
    "cross-3",
  ]) {
    s = harvest(s, getExperiment(s, id), 10);
    s = harvest(s, getExperiment(s, id), 90);
  }
  const p = {
    ...emptyPrediction(),
    shapeDominant: "round",
    colorDominant: "green",
    leftShape: "Rr",
    rightShape: "rr",
    leftColor: "gg",
    rightColor: "Gg",
  };
  s.experiments["cross-2"].firstPrediction = p;
  s.experiments["cross-2"].prediction = p;
  return s;
}
const starterModel = (): Prediction => ({
  ...emptyPrediction(),
  shapeDominant: "round",
  colorDominant: "yellow",
  leftShape: "RR",
  rightShape: "rr",
  leftColor: "Yy",
  rightColor: "yy",
});
afterEach(() => vi.unstubAllGlobals());
describe("evidence checkpoints", () => {
  it("requires a decision and reason, keeps a wrong but testable key, and never copies the old child's alleles", () => {
    let s = fixture();
    delete s.experiments["cross-3"];
    expect(commitReview(s)).toBe(s);
    s.notes = {
      reviewChoice: "keep",
      reviewReason: "Cross 2 was about half of each color.",
    };
    const next = commitReview(s);
    expect(next.modelReview?.colorDominant).toBe("green");
    expect(getExperiment(next, "cross-3").prediction.colorDominant).toBe(
      "green",
    );
    expect(getExperiment(next, "cross-3").prediction.leftColor).toBe("");
    expect(next.experiments["cross-2"]).toEqual(s.experiments["cross-2"]);
    expect(s.modelReview).toBeUndefined();
    next.notes.reviewChoice = "revise";
    next.notes.reviewColor = "yellow";
    expect(commitReview(next).modelReview?.colorDominant).toBe("green");
  });
  it("records an explicit key revision separately from the first model and preserves both through storage/report", () => {
    let s = fixture();
    delete s.experiments["cross-3"];
    s.notes = {
      reviewChoice: "revise",
      reviewShape: "round",
      reviewColor: "yellow",
      reviewReason: "Yellow self produced green, which gg cannot explain.",
    };
    s = commitReview(s);
    expect(s.modelReview?.previous.colorDominant).toBe("green");
    expect(getExperiment(s, "cross-3").prediction.colorDominant).toBe("yellow");
    vi.stubGlobal("localStorage", {
      getItem: (key: string) =>
        key === STORAGE_KEY ? JSON.stringify(s) : null,
    });
    expect(loadSession()).toEqual(s);
    expect(reportText(s)).toContain("G means green");
    expect(reportText(s)).toContain(
      "Decision: revise. Next key: round dominant; yellow dominant.",
    );
  });
  it("requires sufficient data before recording a review or submitting a debrief", () => {
    const s = fixture();
    s.experiments["cross-2"].offspring = s.experiments[
      "cross-2"
    ].offspring.slice(0, 10);
    s.notes = { reviewChoice: "keep", reviewReason: "Half looks right." };
    expect(commitReview(s)).toBe(s);
    expect(submitDebrief(s)).toBe(s);
  });
  it("rejects the coherent green-dominant starter model with the actual contradictory observation", () => {
    const s = fixture();
    const feedback = starterModelFeedback(s, {
      ...starterModel(),
      colorDominant: "green",
      leftColor: "gg",
      rightColor: "GG",
    });
    expect(feedback.fits).toBe(false);
    expect(feedback.message).toContain("25 green offspring out of 100");
    expect(feedback.message).toContain("gg");
  });
  it("requires an evidence-supported shape model while distinguishing finite evidence from proof", () => {
    const s = fixture();
    expect(
      starterModelFeedback(s, {
        ...starterModel(),
        shapeDominant: "wrinkled",
        leftShape: "ww",
        rightShape: "WW",
      }).message,
    ).toContain("Cross 1");
    const hetero = starterModelFeedback(s, {
      ...starterModel(),
      leftShape: "Rr",
    });
    expect(hetero.fits).toBe(false);
    expect(hetero.message).toContain("cannot prove");
    expect(
      starterModelFeedback(s, { ...starterModel(), leftColor: "YY" }).fits,
    ).toBe(false);
    expect(
      starterModelFeedback(s, { ...starterModel(), leftColor: "yY" }).fits,
    ).toBe(true);
  });
  it("retains submitted errors, invalidates stale success, and records a final explanation only after a checked model", () => {
    let s = fixture();
    s.debrief = {
      ...initialDebrief(s),
      model: { ...starterModel(), leftColor: "YY" },
    };
    s = submitDebrief(s);
    expect(debriefModelChecked(s)).toBe(false);
    s.debrief!.explanation = "The tests explain my change.";
    expect(debriefComplete(finishDebrief(s))).toBe(false);
    s.debrief!.model = starterModel();
    expect(debriefModelChecked(s)).toBe(false);
    s = submitDebrief(s);
    expect(debriefModelChecked(s)).toBe(true);
    expect(s.debrief!.attempts[0].model.leftColor).toBe("YY");
    s.debrief!.model.leftShape = "Rr";
    expect(debriefModelChecked(s)).toBe(false);
    expect(s.debrief!.attempts[1].model.leftShape).toBe("RR");
    s.debrief!.model = starterModel();
    s = finishDebrief(s);
    expect(debriefComplete(s)).toBe(true);
    expect(submitDebrief(s)).toBe(s);
    const text = reportText(s);
    expect(text).toContain("Submitted model 1:");
    expect(text).toContain("Parent 1: RRYY");
    expect(text).toContain("Parent 1: RRYy");
    expect(text).toContain("The tests explain my change.");
    expect(text).not.toContain("What did you change your mind about");
    vi.stubGlobal("localStorage", { getItem: () => JSON.stringify(s) });
    expect(debriefComplete(loadSession()!)).toBe(true);
  });
  it("does not discard legacy reflection answers or mark old completed work as a completed debrief", () => {
    const s = fixture();
    s.notes.cross2 = "My old Cross 2 explanation";
    s.notes.final = "My old final claim";
    expect(debriefComplete(s)).toBe(false);
    expect(reportText(s)).toContain("My old Cross 2 explanation");
    expect(reportText(s)).toContain("My old final claim");
  });
});
