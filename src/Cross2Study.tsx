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
