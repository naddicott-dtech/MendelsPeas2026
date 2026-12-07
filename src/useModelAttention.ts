import { useEffect, useState } from "preact/hooks";
import { alleleCount, alleleFields, modelFieldProblem, upgradePrediction, type Experiment } from "./state";

/** Attention follows existing form blockers; it never judges hidden genotypes. */
export function useModelAttention(e: Experiment, enabled: boolean, notationOnly = false) {
  const p = upgradePrediction(e.prediction);
  const fields = alleleFields.filter(field => {
    if (!enabled || !p[field].trim()) return false;
    const dominant = field.endsWith("Shape") ? p.shapeDominant : p.colorDominant;
    if (!dominant) return false;
    if (!notationOnly) return !!modelFieldProblem(e, field);
    const letter = field.endsWith("Shape")
      ? dominant === "round" ? "R" : "W"
      : dominant === "yellow" ? "Y" : "G";
    return alleleCount(p[field], letter) === null;
  });
  const signature = JSON.stringify([e.id, p.shapeDominant, p.colorDominant, ...alleleFields.map(field => p[field])]);
  const [nudgedEdit, setNudgedEdit] = useState("");
  const needed = fields.length > 0;
  useEffect(() => {
    setNudgedEdit("");
    if (!needed) return;
    const timer = window.setTimeout(() => setNudgedEdit(signature), 8000);
    return () => window.clearTimeout(timer);
  }, [signature, needed]);
  return { fields, nudged: needed && nudgedEdit === signature, nudgeNow: () => setNudgedEdit(signature) };
}
