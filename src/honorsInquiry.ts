import { aggregateCounts } from "./genetics";
import { noteReady, type Session } from "./state";

export const pairNames = {
  "shape-color": "Shape + color",
  "shape-height": "Shape + height",
  both: "Both pairings",
  neither: "Neither pairing",
} as const;
export type HonorsPair = keyof typeof pairNames;
export type HonorsDecision = {
  pair: HonorsPair;
  reason: string;
  counts: ReturnType<typeof aggregateCounts>;
  priorRfWork: boolean;
  review?: { pair: HonorsPair; explanation: string };
};
const isPair = (value: string): value is HonorsPair =>
  Object.prototype.hasOwnProperty.call(pairNames, value);

export function canCommitHonors(s: Session): boolean {
  return !s.honorsDecision &&
    (s.experiments["honors-observe"]?.offspring.length ?? 0) >= 100 &&
    isPair(s.notes.honorsPair) && noteReady(s.notes.honorsEvidence);
}
export function commitHonors(s: Session): Session {
  if (!canCommitHonors(s)) return s;
  return { ...s, honorsDecision: {
    pair: s.notes.honorsPair as HonorsPair,
    reason: s.notes.honorsEvidence.trim(),
    counts: aggregateCounts(s.experiments["honors-observe"].offspring),
    priorRfWork: !!s.experiments["honors-investigate"],
  } };
}
export function canReviewHonors(s: Session): boolean {
  return !!s.honorsDecision && !s.honorsDecision.review &&
    s.notes.honorsFinalPair === "shape-height" && noteReady(s.notes.honorsReview);
}
export function finishHonorsReview(s: Session): Session {
  if (!canReviewHonors(s)) return s;
  return { ...s, honorsDecision: { ...s.honorsDecision!, review: {
    pair: "shape-height", explanation: s.notes.honorsReview.trim(),
  } } };
}
export function honorsReady(s: Session): boolean {
  return s.honorsDecision?.review?.pair === "shape-height" &&
    noteReady(s.honorsDecision.review.explanation);
}
