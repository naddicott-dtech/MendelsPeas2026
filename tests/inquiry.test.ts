import { advanceTrace, nextTraceCase, recordTraceAttempt, traceExpected } from "../src/contributionTrace";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  commitReview,
  cross2NextActions,
  reviewReady,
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
    expect(reportText(s)).toContain("G = green");
    expect(reportText(s)).toContain(
      "Decision: revise. Letter choices for Cross 3: round dominant; yellow dominant.",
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
    expect(finishDebrief(s)).toBe(s); // prose alone no longer finishes new work
    while (nextTraceCase(s)) {
      const c = nextTraceCase(s)!;
      s = recordTraceAttempt(s, c.id, traceExpected(c), "check");
      s = advanceTrace(s, c.id);
    }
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


describe("Cross 2 tells students exactly what is unfinished", () => {
  it("identifies idk without rejecting the other filled answer, then clears each blocker", () => {
    const s = fixture();
    s.notes = { reviewReason: "idk", sampleSize: "there are more of them" };
    expect(cross2NextActions(s).map(a => a.target)).toEqual(["review-keep", "review-reason"]);
    s.notes.reviewChoice = "keep";
    expect(cross2NextActions(s).map(a => a.target)).toEqual(["review-reason"]);
    expect(reviewReady(s)).toBe(false);
    s.notes.reviewReason = "I noticed both colors, but I am unsure how the yellow starter made green peas.";
    expect(cross2NextActions(s)).toEqual([]);
    expect(reviewReady(s)).toBe(true);
  });
  it("accepts an explicit inability to predict without demanding a guessed explanation", () => {
    const s = fixture();
    s.notes = { reviewChoice: "keep", reviewReason: "I don't know how to predict this yet", sampleSize: "there are more of them" };
    expect(cross2NextActions(s)).toEqual([]);
    expect(reviewReady(s)).toBe(true);
    const committed = commitReview(s);
    expect(committed.modelReview?.reason).toBe("I don't know how to predict this yet");
    expect(committed.modelReview?.colorDominant).toBe("green");
    expect(reportText(committed)).toContain("I don't know how to predict this yet");
    s.notes.reviewReason = "I don’t know how to predict this yet.";
    expect(reviewReady(s)).toBe(true);
  });
  it("names missing revision keys and sample response, and respects a previously recorded decision", () => {
    let s = fixture();
    s.notes = { reviewChoice: "revise", reviewReason: "The yellow starter made green children." };
    expect(cross2NextActions(s).map(a => a.target)).toEqual(["review-shape", "review-color", "answer-sampleSize"]);
    s.notes.reviewShape = "round";
    s.notes.reviewColor = "yellow";
    s = commitReview(s);
    s.notes.reviewReason = "idk";
    expect(cross2NextActions(s).map(a => a.target)).toEqual(["answer-sampleSize"]);
  });
  it("reports the actual expanded sample instead of silently calling 300 offspring 100", () => {
    let s = fixture();
    s = harvest(s, getExperiment(s, "cross-2"), 200);
    s.notes.sampleSize = "there are more of them";
    expect(reportText(s)).toContain("Compare the first 10 with all 300 offspring.");
    expect(reportText(s)).not.toContain("Compare the first 10 with all 100 offspring.");
  });
});
