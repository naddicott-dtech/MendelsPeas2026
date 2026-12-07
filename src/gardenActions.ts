import { collectionRemaining, ordinaryPredictionReady, type Experiment, type Phase } from './state';

export type GardenAction = {
  kind: 'plant' | 'grow' | 'pollinate' | 'harvest';
  label: string;
  disabled: boolean;
  phase?: Phase;
  count?: number;
};
// Scene targets and conventional buttons use the same readiness and action.
export function nextGardenAction(e: Experiment): GardenAction {
  const self = e.parents[0].id === e.parents[1].id;
  if (e.phase === 'choose') return {
    kind: 'plant', label: self ? 'Plant this seed' : 'Plant these seeds',
    disabled: e.linked ? !e.prediction.reason.trim() : !ordinaryPredictionReady(e),
    phase: 'planted',
  };
  if (e.phase === 'planted') return {kind:'grow', label:'Grow to flowering plants', disabled:false, phase:'grown'};
  if (e.phase === 'grown') return {kind:'pollinate', label:self ? 'Self-pollinate the flowers' : 'Cross-pollinate a flower', disabled:false, phase:'fertilized'};
  const remaining = collectionRemaining(e);
  if (remaining === 0) return {kind:'harvest', label:'Sample complete · enough to see the pattern', disabled:true, count:0};
  const count = Math.min(remaining, !e.offspring.length ? 10 : e.linked ? 500 : e.offspring.length < 100 ? 100-e.offspring.length : 100);
  return {kind:'harvest', label: !e.offspring.length ? 'Collect the first 10' : e.linked ? `Collect and grow ${count}` : e.offspring.length < 100 ? `Collect ${count} more · reach 100` : `Collect ${count} more`, disabled:false, count};
}

// Pod grouping is only a display convention. It never samples or changes seeds.
export function harvestedPods(e: Experiment) {
  const batch = e.lastBatchSize ? e.offspring.slice(-e.lastBatchSize) : e.offspring;
  return Array.from({length: Math.ceil(batch.length / 5)}, (_, i) => batch.slice(i*5, i*5+5));
}
