import { aggregateCounts } from "./genetics";
import { honorsReady } from "./honorsInquiry";
import { collectionRemaining, harvest, honorsSeeds, makeExperiment, noteReady, type Experiment, type Session } from "./state";

export type RFTrial = { experiment: Experiment; estimate: string; check?: { total: number; estimate: string; correct: boolean } };
export type RFExploration = { open: boolean; selectedId: string; trials: RFTrial[] };
export const rfPredictions = [
  ["Original combinations more common", "Original combinations more common"],
  ["All four combinations about equal", "All four combinations about equal"],
  ["Recombinant combinations more common", "Recombinant combinations more common"],
  ["I’m not sure yet", "I’m not sure yet"],
] as [string, string][];

export function requiredHonorsComplete(s: Session): boolean {
  return (s.experiments["honors-investigate"]?.offspring.length ?? 0) >= 500 &&
    honorsReady(s) && ["honorsCompare", "honorsMap"].every(key => noteReady(s.notes[key])) &&
    ["rfCount1", "rfCount2", "rfTotal", "rfResult", "rfClasses"].every(key => !!s.notes[key]?.trim());
}
export function validExplorationRf(rf: number): boolean {
  return Number.isInteger(rf) && rf >= 0 && rf <= 50;
}
export function startRFTrial(s: Session, rf: number, prediction: string): Session {
  if (!requiredHonorsComplete(s) || !validExplorationRf(rf) || !rfPredictions.some(([value]) => value === prediction)) return s;
  const trials = s.rfExploration?.trials ?? [];
  const id = `rf-extra-${trials.length + 1}`;
  const experiment = makeExperiment(id, `Optional RF experiment ${trials.length + 1}`, honorsSeeds(), true, rf);
  experiment.prediction.reason = prediction;
  return { ...s, rfExploration: { open: true, selectedId: id, trials: [...trials, { experiment, estimate: "" }] } };
}
export function updateRFTrial(s: Session, id: string, update: (trial: RFTrial) => RFTrial): Session {
  if (!s.rfExploration) return s;
  return { ...s, rfExploration: { ...s.rfExploration, trials: s.rfExploration.trials.map(trial =>
    trial.experiment.id === id ? update(trial) : trial) } };
}
export function harvestRFTrial(s: Session, id: string, count: number): Session {
  const trial = s.rfExploration?.trials.find(trial => trial.experiment.id === id);
  if (!trial || !["fertilized", "harvested"].includes(trial.experiment.phase) || collectionRemaining(trial.experiment) === 0) return s;
  // Reuse the engine but retain only this optional experiment, never its temporary
  // placement in the required experiment dictionary or any required report fields.
  const experiment = harvest(s, trial.experiment, count).experiments[id];
  return updateRFTrial(s, id, previous => ({ ...previous, experiment, check: undefined }));
}
export function recombinantCount(e: Experiment): number {
  const counts = aggregateCounts(e.offspring).shapeHeight;
  return counts["round-short"] + counts["wrinkled-tall"];
}
export function checkRFTrial(s: Session, id: string): Session {
  return updateRFTrial(s, id, trial => {
    const total = trial.experiment.offspring.length;
    if (!total || !trial.estimate.trim() || !Number.isFinite(Number(trial.estimate))) return trial;
    const actual = 100 * recombinantCount(trial.experiment) / total;
    return { ...trial, check: { total, estimate: trial.estimate, correct: Math.abs(Number(trial.estimate) - actual) <= .11 } };
  });
}
