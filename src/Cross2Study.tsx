import { aggregateCounts } from "./genetics";
import { commitHonors, finishHonorsReview } from "./honorsInquiry";
import { commitReview } from "./inquiry";
import { App } from "./App";
import { coreSeeds, makeExperiment, emptyPrediction, getExperiment, harvest, newSession, type Session } from "./state";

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
export function honorsStudySession(): Session {
    const s = debriefStudySession();
    const model = { ...emptyPrediction(), shapeDominant: "round", colorDominant: "yellow",
      leftShape: "RR", leftColor: "Yy", rightShape: "rr", rightColor: "yy" };
    return { ...s, route: "honors", step: 5, maxStep: 5,
      debrief: { model, attempts: [{ model, feedback: "Synthetic QA setup" }],
        explanation: "Synthetic completed core work for honors interface QA.", complete: true } };
}
export function HonorsStudy() { return <App makeInitialSession={honorsStudySession} />; }

// Starts after synthetic required work; optional RF records are intentionally empty.
export function rfStudySession(): Session {
  let s = honorsStudySession();
  s = harvest(s, getExperiment(s, "honors-observe"), 500);
  Object.assign(s.notes, { honorsPair: "shape-height", honorsEvidence: "Synthetic prerequisite: shape and height favor the founding combinations." });
  s = commitHonors(s);
  Object.assign(s.notes, { honorsFinalPair: "shape-height", honorsReview: "Synthetic prerequisite: the recessive tester lets us infer the hybrid contribution." });
  s = finishHonorsReview(s);
  s = harvest(s, { ...getExperiment(s, "honors-investigate"), rf: 17 }, 500);
  const counts = aggregateCounts(s.experiments["honors-investigate"].offspring);
  const a = counts.shapeHeight["round-short"], b = counts.shapeHeight["wrinkled-tall"];
  Object.assign(s.notes, { honorsCompare: "Synthetic required sample completed before this focused trial.",
    honorsMap: "Synthetic prerequisite; not the virtual learner's explanation.",
    rfCount1: String(a), rfCount2: String(b), rfTotal: "500", rfResult: ((a + b) / 5).toFixed(1),
    rfClasses: "round-short,wrinkled-tall" });
  return { ...s, step: 6, maxStep: 6, honorsFamilySeen: true };
}
export function RFStudy() { return <App makeInitialSession={rfStudySession} />; }

// Focused transition trial: prior Cross2 work assigned; Cross3 is still unplanted.
export function transitionStudySession(): Session {
  let s = cross2StudySession();
  s.notes = { reviewChoice: 'keep', reviewReason: 'I am keeping my choices for now, but need help comparing them with the starter tests.', sampleSize: 'The larger sample is closer to half of each appearance.' };
  s = commitReview(s);
  return { ...s, step: 4, maxStep: 4 };
}
export function TransitionStudy() { return <App makeInitialSession={transitionStudySession} />; }

// Synthetic near-limit sample for collection-control QA, never a learner record.
export function CollectionStudy() {
  const makeInitialSession = () => {
    let s: Session = { ...honorsStudySession(), route: "regular" };
    const e = makeExperiment("custom-1", "Custom cross 1", coreSeeds());
    e.prediction = { ...emptyPrediction(), shape: "50", color: "50" };
    s = harvest(s, e, 9995);
    return s;
  };
  return <App makeInitialSession={makeInitialSession} />;
}
