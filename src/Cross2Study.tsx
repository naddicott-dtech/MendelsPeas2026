import { commitReview } from "./inquiry";
import { App } from "./App";
import { emptyPrediction, getExperiment, harvest, newSession, type Session } from "./state";

// DEV-only, synthetic earlier work. Mounted only under a checkpoint-* trial namespace.
// Uses the real lesson, controls and gates; never imports or copies browser records.
export function cross2StudySession(): Session {
  let s: Session = { ...newSession(), rngSeed: 317, step: 3, maxStep: 3,
    initial: { color: "green", reason: "Green peas are familiar." },
    checkpointViews: { "cross-2": true },
  };
  for (const id of ["self-yellow", "self-green", "cross-1"]) {
    s = harvest(s, getExperiment(s, id), 10);
    s = harvest(s, getExperiment(s, id), 90);
  }
  const prediction = {
    ...emptyPrediction(), shapeDominant: "round", colorDominant: "green",
    leftShape: "Rr", rightShape: "rr", leftColor: "gg", rightColor: "Gg",
  };
  const cross = { ...getExperiment(s, "cross-2"), prediction, firstPrediction: structuredClone(prediction) };
  s = harvest(s, cross, 10);
  s = harvest(s, getExperiment(s, "cross-2"), 90);
  s = harvest(s, getExperiment(s, "cross-2"), 100);
  s = harvest(s, getExperiment(s, "cross-2"), 100);
  return s;
}
export function Cross2Study() { return <App makeInitialSession={cross2StudySession} />; }

export function debriefStudySession(): Session {
  let s = cross2StudySession();
  s.notes = { reviewChoice: 'keep', reviewReason: "I don't know how to predict the Yellow Starter self-cross yet.", sampleSize: 'there are more of them' };
  s = commitReview(s);
  const prediction = { ...emptyPrediction(), shapeDominant: 'round', colorDominant: 'green', leftShape: 'Rr', leftColor: 'Gg', rightShape: 'rr', rightColor: 'Gg' };
  s = harvest(s, { ...getExperiment(s, 'cross-3'), prediction, firstPrediction: structuredClone(prediction) }, 10);
  s = harvest(s, getExperiment(s, 'cross-3'), 90);
  return { ...s, step: 4, maxStep: 4, checkpointViews: { ...s.checkpointViews, 'cross-3': true } };
}
export function DebriefStudy() { return <App makeInitialSession={debriefStudySession} />; }

// Development QA starts at honors with explicitly synthetic completed core work.
export function HonorsStudy() {
  return <App makeInitialSession={() => {
    const s = debriefStudySession();
    const model = { ...emptyPrediction(), shapeDominant: "round", colorDominant: "yellow",
      leftShape: "RR", leftColor: "Yy", rightShape: "rr", rightColor: "yy" };
    return { ...s, route: "honors", step: 5, maxStep: 5,
      debrief: { model, attempts: [{ model, feedback: "Synthetic QA setup" }],
        explanation: "Synthetic completed core work for honors interface QA.", complete: true } };
  }} />;
}
