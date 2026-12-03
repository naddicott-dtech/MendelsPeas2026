import { aggregateCounts } from "./genetics";
import {
  alleleCount,
  coreComplete,
  coreSeeds,
  emptyPrediction,
  getExperiment,
  makeExperiment,
  modelNextStep,
  noteReady,
  upgradePrediction,
  type Prediction,
  type Session,
} from "./state";

export type ModelReview = {
  choice: "keep" | "revise";
  shapeDominant: string;
  colorDominant: string;
  reason: string;
  previous: Prediction;
};
export type Debrief = {
  model: Prediction;
  attempts: { model: Prediction; feedback: string }[];
  explanation: string;
  complete: boolean;
};
export function initialDebrief(s: Session): Debrief {
  const previous = upgradePrediction(
    getExperiment(s, "cross-3").firstPrediction ??
      getExperiment(s, "cross-3").prediction,
  );
  return {
    model: {
      ...emptyPrediction(),
      shapeDominant: previous.shapeDominant,
      colorDominant: previous.colorDominant,
    },
    attempts: [],
    explanation: "",
    complete: false,
  };
}
export function commitReview(s: Session): Session {
  if (s.modelReview) return s;
  const e = getExperiment(s, "cross-2");
  const previous = upgradePrediction(e.firstPrediction ?? e.prediction);
  const choice = s.notes.reviewChoice;
  const shapeDominant =
    choice === "keep" ? previous.shapeDominant : s.notes.reviewShape;
  const colorDominant =
    choice === "keep" ? previous.colorDominant : s.notes.reviewColor;
  if (
    e.offspring.length < 100 ||
    !["keep", "revise"].includes(choice) ||
    !noteReady(s.notes.reviewReason) ||
    !["round", "wrinkled"].includes(shapeDominant) ||
    !["yellow", "green"].includes(colorDominant)
  )
    return s;
  return {
    ...s,
    modelReview: {
      choice: choice as ModelReview["choice"],
      shapeDominant,
      colorDominant,
      reason: s.notes.reviewReason,
      previous: structuredClone(previous),
    },
  };
}
export function reviewReady(s: Session): boolean {
  return !!commitReview(s).modelReview;
}
export function starterModelFeedback(
  s: Session,
  model: Prediction,
): { fits: boolean; message: string } {
  const e = {
    ...makeExperiment("debrief", "Original starters", coreSeeds()),
    prediction: model,
  };
  const next = modelNextStep(e);
  if (next)
    return {
      fits: false,
      message: next.message
        .replace("selected offspring", "round yellow starter")
        .replace("other parent", "wrinkled green starter"),
    };
  const p = upgradePrediction(model);
  const yellow = aggregateCounts(s.experiments["self-yellow"]?.offspring ?? []);
  if (p.colorDominant === "green")
    return {
      fits: false,
      message: `Under G = green, a yellow starter must be gg. Its self-cross could pass only g, predicting all yellow. Your yellow starter produced ${yellow.color.green} green offspring out of ${yellow.total}. Reconsider the color key: dominant describes a mixed pair, not the more familiar color.`,
    };
  if (p.shapeDominant === "wrinkled")
    return {
      fits: false,
      message:
        "Under W = wrinkled, the round starter is ww. A true-breeding wrinkled starter would be WW, so their Cross 1 children would all be Ww and wrinkled. Compare that prediction with your round Cross 1 children. Reconsider the shape key.",
    };
  if (alleleCount(p.leftColor, "Y") !== 1)
    return {
      fits: false,
      message: `YY could pass only Y in self-pollination, so it cannot explain the ${yellow.color.green} green offspring in your yellow starter test. Which two copies let a yellow plant pass either color allele?`,
    };
  if (alleleCount(p.leftShape, "R") !== 2)
    return {
      fits: false,
      message:
        "Rr self-pollination allows wrinkled offspring. Your yellow starter test and Cross 1 both gave round offspring only. RR is the better-supported starter model here. A finite sample alone cannot prove true breeding.",
    };
  return {
    fits: true,
    message:
      "This starter model explains the guided patterns. Next, connect the letters to your evidence.",
  };
}
export function submitDebrief(s: Session): Session {
  if (!coreComplete(s) || s.debrief?.complete) return s;
  const d = s.debrief ?? initialDebrief(s);
  const feedback = starterModelFeedback(s, d.model);
  return {
    ...s,
    debrief: {
      ...d,
      attempts: [
        ...d.attempts,
        { model: structuredClone(d.model), feedback: feedback.message },
      ],
    },
  };
}
export function debriefModelChecked(s: Session): boolean {
  const d = s.debrief;
  const last = d?.attempts.at(-1);
  return (
    !!d &&
    !!last &&
    JSON.stringify(last.model) === JSON.stringify(d.model) &&
    starterModelFeedback(s, d.model).fits
  );
}
export function finishDebrief(s: Session): Session {
  if (
    !coreComplete(s) ||
    !debriefModelChecked(s) ||
    !noteReady(s.debrief?.explanation)
  )
    return s;
  return { ...s, debrief: { ...s.debrief!, complete: true } };
}
export function debriefComplete(s: Session): boolean {
  return (
    !!s.debrief?.complete &&
    debriefModelChecked(s) &&
    noteReady(s.debrief.explanation)
  );
}
