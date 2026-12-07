import { expectedDistribution, phenotype } from "./genetics";
import { noteReady, type Experiment, type Session } from "./state";

export type CustomOutcome = "new-pattern" | "wrinkled-yellow" | "repeat";
export type CustomReportChoice = { experimentId: string; outcome: CustomOutcome };
const guided = ["self-yellow", "self-green", "cross-1", "cross-2", "cross-3"];
export function matchingEarlierCross(e: Experiment, s: Session): Experiment | undefined {
  const d = expectedDistribution(...e.parents).shapeColor;
  return guided.map(id => s.experiments[id]).find(old => {
    if (!old) return false;
    const ref = expectedDistribution(...old.parents).shapeColor;
    return Object.keys(d).every(k => Math.abs(d[k as keyof typeof d] - ref[k as keyof typeof d]) < 1e-8);
  });
}
export function customOutcome(e: Experiment, s: Session): CustomOutcome {
  if (!matchingEarlierCross(e, s)) return "new-pattern";
  if (e.parents.some(p => { const look = phenotype(p); return look.shape === "wrinkled" && look.color === "yellow"; })) return "wrinkled-yellow";
  return "repeat";
}
/** Prefer demonstrated novelty, then the teacher's alternative, then a documented repeat. */
export function customReportChoice(s: Session, activeId?: string): CustomReportChoice | undefined {
  // While editing a chosen attempt, do not show a previous attempt's finish warning.
  if (activeId) {
    const active = s.experiments[activeId];
    if (!active || active.offspring.length < 100 || !noteReady(active.note || s.notes.custom)) return undefined;
  }
  const choices = Object.values(s.experiments)
    .filter(e => e.id.startsWith("custom-") && e.offspring.length >= 100 && noteReady(e.note || s.notes.custom))
    .map(e => ({ experimentId: e.id, outcome: customOutcome(e, s) }));
  return choices.find(c => c.outcome === "new-pattern") ?? choices.find(c => c.outcome === "wrinkled-yellow") ?? choices.at(-1);
}
export function customOutcomeText(outcome: CustomOutcome): string {
  return outcome === "new-pattern" ? "New offspring pattern demonstrated."
    : outcome === "wrinkled-yellow" ? "Wrinkled-yellow exploration accepted; a new offspring pattern was not demonstrated."
    : "Continued with a repeated pattern; a new offspring pattern was not demonstrated.";
}
