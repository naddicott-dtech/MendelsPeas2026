import { customOutcomeText, type CustomReportChoice } from "./customInquiry";
import type { RFExploration } from "./rfExploration";
import { traceReport } from "./contributionTrace";
import { honorsReady, pairNames, type HonorsDecision } from "./honorsInquiry";
import type { ModelReview, Debrief } from "./inquiry";
import {
  aggregateCounts,
  colorHeightCounts,
  makeCoreStarters,
  makeHonorsFounders,
  phenotype,
  sampleCross,
  seededRng,
  type Seed,
} from "./genetics";

export type Phase = "choose" | "planted" | "grown" | "fertilized" | "harvested";
export type AlleleField =
  | "leftShape"
  | "rightShape"
  | "leftColor"
  | "rightColor";
export type AlleleIssue =
  | "one-copy"
  | "copy-count"
  | "notation"
  | "key-conflict";
export type Prediction = {
  format?: 2;
  attempts?: { field: AlleleField; value: string; issue: AlleleIssue }[];
  shape: string;
  color: string;
  leftShape: string;
  rightShape: string;
  leftColor: string;
  rightColor: string;
  shapeDominant: string;
  colorDominant: string;
  reason: string;
};
export type Experiment = {
  id: string;
  title: string;
  parents: [Seed, Seed];
  phase: Phase;
  prediction: Prediction;
  firstPrediction?: Prediction;
  offspring: Seed[];
  linked: boolean;
  rf: number;
  note: string;
  lastBatchSize?: number;
};
export type Session = {
  version: 1;
  startedAt: string;
  route: "regular" | "honors";
  step: number;
  maxStep: number;
  rngSeed: number;
  initial: { color: string; reason: string };
  firstInitial?: { color: string; reason: string };
  experiments: Record<string, Experiment>;
  savedSeeds: Seed[];
  notes: Record<string, string>;
  firstNotes: Record<string, string>;
  reduceMotion: boolean;
  reveal: boolean;
  lineageSeen?: boolean;
  checkpointViews?: Record<string, boolean>;
  modelReview?: ModelReview;
  debrief?: Debrief;
  honorsDecision?: HonorsDecision;
  honorsFamilySeen?: boolean;
  honorsExplorationOpen?: boolean;
  rfExploration?: RFExploration;
  customReportChoice?: CustomReportChoice;
};
export const STORAGE_KEY =
  "mendels-peas-2026-v1" +
  (typeof location !== "undefined" &&
  new URLSearchParams(location.search).get("trial")
    ? ":" +
      new URLSearchParams(location.search)
        .get("trial")
        ?.replace(/[^a-z0-9-]/gi, "")
        .slice(0, 40)
    : "");
export const emptyPrediction = (): Prediction => ({
  format: 2,
  shape: "",
  color: "",
  leftShape: "",
  rightShape: "",
  leftColor: "",
  rightColor: "",
  shapeDominant: "",
  colorDominant: "",
  reason: "",
});
export function newSession(): Session {
  const params =
    typeof location === "undefined"
      ? null
      : new URLSearchParams(location.search);
  const requestedSeed = params?.get("studySeed");
  const controlledSeed =
    !!params?.get("trial") &&
    requestedSeed !== null &&
    requestedSeed !== undefined &&
    /^\d+$/.test(requestedSeed) &&
    Number(requestedSeed) <= 4294967295
      ? Number(requestedSeed)
      : null;
  return {
    version: 1,
    startedAt: new Date().toISOString(),
    route: "regular",
    step: 0,
    maxStep: 0,
    rngSeed: controlledSeed ?? crypto.getRandomValues(new Uint32Array(1))[0],
    initial: { color: "", reason: "" },
    experiments: {},
    savedSeeds: [],
    notes: {},
    firstNotes: {},
    reduceMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
    reveal: false,
  };
}
export function loadSession(): Session | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    if (
      s?.version !== 1 ||
      !s.experiments ||
      !Array.isArray(s.savedSeeds) ||
      !s.initial ||
      !s.notes ||
      !Number.isInteger(s.step) ||
      s.step < 0 ||
      s.step > 6
    )
      return null;
    const names: Record<string, string> = {
      "Starter plant A": "Original round yellow starter",
      "Starter plant B": "Original wrinkled green starter",
      "True-breeding founder A": "True-breeding round yellow tall founder",
      "True-breeding founder B": "True-breeding wrinkled green short founder",
    };
    for (const e of Object.values(s.experiments) as Experiment[])
      e.parents = e.parents.map((p) => ({
        ...p,
        origin: names[p.origin] ?? p.origin,
      })) as [Seed, Seed];
    return s as Session;
  } catch {
    return null;
  }
}
export function coreSeeds(): [Seed, Seed] {
  return makeCoreStarters();
}
export function honorsSeeds(): [Seed, Seed] {
  const [a, b] = makeHonorsFounders();
  const hybrid = sampleCross(a, b, 1, {
    linked: true,
    rf: 10,
    rng: seededRng(41),
    crossId: "honors-source",
  })[0];
  return [
    { ...hybrid, origin: "Hybrid from the honors source cross" },
    { ...b, origin: "Honors tester: wrinkled green, short" },
  ];
}
export function makeExperiment(
  id: string,
  title: string,
  parents: [Seed, Seed],
  linked = false,
  rf = 10,
): Experiment {
  return {
    id,
    title,
    parents,
    phase: "choose",
    prediction: emptyPrediction(),
    offspring: [],
    linked,
    rf,
    note: "",
  };
}
export function parentsFor(s: Session, id: string): [Seed, Seed] {
  const [yellow, green] = coreSeeds();
  if (id === "self-yellow") return [yellow, yellow];
  if (id === "self-green") return [green, green];
  if (id === "cross-1") return [yellow, green];
  if (id.startsWith("honors")) return honorsSeeds();
  const wanted = id === "cross-2" ? "yellow" : "green";
  const children = s.experiments["cross-1"]?.offspring ?? [];
  const child = children.find((p) => phenotype(p).color === wanted);
  return [child ?? yellow, green];
}
export const experimentTitles: Record<string, string> = {
  "self-yellow": "Starting yellow seed · self-pollination",
  "self-green": "Starting green seed · self-pollination",
  "cross-1": "Cross 1",
  "cross-2": "Cross 2",
  "cross-3": "Cross 3",
  "honors-observe": "Honors · compare trait pairings",
  "honors-investigate": "Honors · your RF experiment",
};
export function getExperiment(s: Session, id: string): Experiment {
  const reviewed =
    id === "cross-3" && s.modelReview
      ? {
          ...makeExperiment(id, experimentTitles[id], parentsFor(s, id)),
          prediction: {
            ...emptyPrediction(),
            shapeDominant: s.modelReview.shapeDominant,
            colorDominant: s.modelReview.colorDominant,
          },
        }
      : undefined;
  return (
    s.experiments[id] ??
    reviewed ??
    makeExperiment(
      id,
      experimentTitles[id] ?? id,
      parentsFor(s, id),
      id.startsWith("honors"),
    )
  );
}
export const GUIDED_SAMPLE_LIMIT = 300;
export const EXPLORATION_SAMPLE_LIMIT = 10_000;
export function isGuidedExperiment(e: Experiment): boolean {
  return ["self-yellow", "self-green", "cross-1", "cross-2", "cross-3"].includes(e.id) && !e.linked;
}
export function collectionRemaining(e: Experiment): number {
  return Math.max(0, (isGuidedExperiment(e) ? GUIDED_SAMPLE_LIMIT : EXPLORATION_SAMPLE_LIMIT) - e.offspring.length);
}
export function harvest(s: Session, e: Experiment, n: number): Session {
  n = Math.min(n, collectionRemaining(e));
  if (n <= 0) return s; // Preserve existing larger samples; never truncate them.

  const salt = [...e.id].reduce(
    (acc, c) => Math.imul(acc, 31) + c.charCodeAt(0),
    0,
  );
  const fresh = sampleCross(...e.parents, n, {
    linked: e.linked,
    rf: e.rf,
    rng: seededRng(s.rngSeed + salt + e.offspring.length * 7919),
    crossId: `${e.id}-batch-${e.offspring.length}`,
  }).map((p) => ({
    ...p,
    origin: e.title,
    crossId: e.id,
    parentIds: [e.parents[0].id, e.parents[1].id] as [string, string],
  }));
  const next = {
    ...e,
    phase: "harvested" as Phase,
    lastBatchSize: n,
    offspring: [...e.offspring, ...fresh],
  };
  let savedSeeds = [...s.savedSeeds];
  if (e.id === "cross-1")
    for (const color of ["yellow", "green"]) {
      if (
        !savedSeeds.some(
          (p) => p.crossId === "cross-1" && phenotype(p).color === color,
        )
      ) {
        const p = next.offspring.find((p) => phenotype(p).color === color);
        if (p) savedSeeds.push(p);
      }
    }
  return { ...s, experiments: { ...s.experiments, [e.id]: next }, savedSeeds };
}
/** Choose by visible appearance and collection order only, never by hidden genotype. */
export function nextCollectableSeed(
  experiment: Experiment,
  saved: readonly Seed[],
  shape: string,
  color: string,
): Seed | undefined {
  const savedIds = new Set(saved.map((seed) => seed.id));
  return experiment.offspring.find((seed) => {
    const visible = phenotype(seed);
    return (
      !savedIds.has(seed.id) &&
      visible.shape === shape &&
      visible.color === color
    );
  });
}

/** Migration is explicit: a student typing a numeric character is never interpreted as an allele count. */
export function upgradePrediction(p: Prediction): Prediction {
  if (p.format === 2) return p;
  const next = { ...p, format: 2 as const };
  for (const field of [
    "leftShape",
    "rightShape",
    "leftColor",
    "rightColor",
  ] as AlleleField[]) {
    const letter = field.endsWith("Shape")
      ? p.shapeDominant === "wrinkled"
        ? "W"
        : "R"
      : p.colorDominant === "green"
        ? "G"
        : "Y";
    const v = p[field];
    next[field] =
      v === "2"
        ? letter + letter
        : v === "1"
          ? letter + letter.toLowerCase()
          : v === "0"
            ? letter.toLowerCase().repeat(2)
            : v;
  }
  return next;
}
export function compactAlleles(value: string): string {
  return value.replace(/\s+/g, "");
}
export function alleleIssue(value: string, letter: string): AlleleIssue | null {
  const v = compactAlleles(value);
  if (!v) return null;
  if ([...v].some((c) => c.toUpperCase() !== letter)) return "notation";
  if (v.length === 1) return "one-copy";
  if (v.length !== 2) return "copy-count";
  return null;
}
export function alleleCount(value: string, letter: string): number | null {
  const v = compactAlleles(value);
  if (v.length !== 2 || alleleIssue(v, letter)) return null;
  return [...v].filter((c) => c === letter).length;
}
export function modelPercent(
  a: string,
  b: string,
  dominantAppearance: string,
  appearance: string,
): number | null {
  const letter: Record<string, string> = {
    round: "R",
    wrinkled: "W",
    yellow: "Y",
    green: "G",
  };
  const symbol = letter[dominantAppearance];
  if (!symbol) return null;
  const first = alleleCount(a, symbol),
    second = alleleCount(b, symbol);
  if (first === null || second === null) return null;
  const p = 1 - (1 - first / 2) * (1 - second / 2);
  return Math.round(100 * (dominantAppearance === appearance ? p : 1 - p));
}
export function modelReady(raw: Prediction): boolean {
  const p = upgradePrediction(raw),
    shape = p.shapeDominant === "round" ? "R" : "W",
    color = p.colorDominant === "yellow" ? "Y" : "G";
  return (
    !!p.shapeDominant &&
    !!p.colorDominant &&
    alleleCount(p.leftShape, shape) !== null &&
    alleleCount(p.rightShape, shape) !== null &&
    alleleCount(p.leftColor, color) !== null &&
    alleleCount(p.rightColor, color) !== null
  );
}
export const alleleFields: AlleleField[] = [
  "leftShape",
  "leftColor",
  "rightShape",
  "rightColor",
];
export function alleleFieldId(
  experimentId: string,
  field: AlleleField,
): string {
  return (
    experimentId +
    "-" +
    (field.startsWith("left") ? "left" : "right") +
    "-" +
    (field.endsWith("Shape") ? "shape" : "color")
  );
}
export type ModelProblem = {
  kind: AlleleIssue | "missing";
  field: AlleleField;
  message: string;
  action: string;
  explanation: string;
};
/** Compare with visible appearance under the student's key, never with hidden genotype. */
export function modelFieldProblem(
  e: Experiment,
  field: AlleleField,
): ModelProblem | null {
  const p = upgradePrediction(e.prediction),
    trait = field.endsWith("Shape") ? "shape" : "color",
    side = field.startsWith("left") ? 0 : 1;
  const dominant = trait === "shape" ? p.shapeDominant : p.colorDominant;
  if (!dominant) return null;
  const letter =
    trait === "shape"
      ? dominant === "round"
        ? "R"
        : "W"
      : dominant === "yellow"
        ? "Y"
        : "G";
  const recessive =
    trait === "shape"
      ? dominant === "round"
        ? "wrinkled"
        : "round"
      : dominant === "yellow"
        ? "green"
        : "yellow";
  const observed = phenotype(e.parents[side])[trait],
    who = side ? "the other parent" : "the selected offspring",
    value = compactAlleles(p[field]);
  const result = (
    kind: ModelProblem["kind"],
    message: string,
    action: string,
    explanation: string,
  ): ModelProblem => ({ kind, field, message, action, explanation });
  if (!value)
    return result(
      "missing",
      "Type your allele hypothesis.",
      "Enter " + trait + " alleles for " + who + ".",
      "Use your chosen key to describe the genetic information you think this parent carries.",
    );
  const mixedAppearanceInitials =
    trait === "color" ? /^(gy|yg)$/i.test(value) : /^(rw|wr)$/i.test(value);
  if (mixedAppearanceInitials)
    return result(
      "notation",
      "These are two copies of the same " + trait + " gene.",
      "Use " +
        letter +
        "/" +
        letter.toLowerCase() +
        " for both copies in " +
        who +
        "’s " +
        trait +
        " field.",
      "In this pea model, the two appearances come from versions of one gene. " +
        "Your key uses " +
        letter +
        " for " +
        dominant +
        " and " +
        letter.toLowerCase() +
        " for " +
        recessive +
        ". " +
        "Write both copies using that letter family. You decide whether the copies match or differ.",
    );
  const syntax = alleleIssue(value, letter);
  if (syntax === "notation")
    return result(
      "notation",
      "Your " +
        trait +
        " key uses " +
        letter +
        "/" +
        letter.toLowerCase() +
        ".",
      "Use your " +
        letter +
        "/" +
        letter.toLowerCase() +
        " key in " +
        who +
        "’s " +
        trait +
        " field.",
      "Use one letter family for this gene, keeping the case you intend. You can change your key if you mean a different dominant version.",
    );
  if (syntax === "copy-count")
    return result(
      "copy-count",
      "Use two letters for this trait.",
      "Check the number of " + trait + " alleles for " + who + ".",
      "A plant has two copies of this gene, one from each parent. The other gene has its own field.",
    );
  const predicted = value.includes(letter)
    ? dominant
    : value.length === 2
      ? recessive
      : null;
  if (predicted && predicted !== observed)
    return result(
      "key-conflict",
      "Your key makes " +
        (value.includes(letter) ? letter : value) +
        " " +
        predicted +
        "; this parent is " +
        observed +
        ".",
      "Review " + who + "’s " + trait + " alleles or your " + trait + " key.",
      (value.includes(letter)
        ? "Under your key, one uppercase " +
          letter +
          " is enough for " +
          dominant +
          ". " +
          recessive[0].toUpperCase() +
          recessive.slice(1) +
          " would need two lowercase " +
          letter.toLowerCase() +
          " copies. "
        : "Under your key, two lowercase copies predict " +
          recessive +
          ". " +
          dominant[0].toUpperCase() +
          dominant.slice(1) +
          " would need at least one uppercase " +
          letter +
          ". ") +
        "Reconsider this pair or your dominance idea. The garden has not revealed this parent’s genes.",
    );
  if (syntax === "one-copy")
    return result(
      "one-copy",
      "Add the second copy.",
      "Add a second " + trait + " allele for " + who + ".",
      "Like the two contributions in Pigeonetics: this plant has one copy from each parent. The second version can match the first or differ.",
    );
  return null;
}
export function modelConsistent(e: Experiment): boolean {
  return (
    modelReady(e.prediction) &&
    alleleFields.every((field) => !modelFieldProblem(e, field))
  );
}
export function modelNextStep(
  e: Experiment,
): { target: string; message: string } | null {
  const p = upgradePrediction(e.prediction);
  if (!p.shapeDominant)
    return {
      target: e.id + "-shape-dominant",
      message: "Choose which shape you think is dominant.",
    };
  if (!p.colorDominant)
    return {
      target: e.id + "-color-dominant",
      message: "Choose which color you think is dominant.",
    };
  for (const field of alleleFields) {
    const issue = modelFieldProblem(e, field);
    if (issue)
      return { target: alleleFieldId(e.id, field), message: issue.action };
  }
  return null;
}
export function ordinaryPredictionReady(e: Experiment): boolean {
  return e.id === "cross-2" || e.id === "cross-3"
    ? modelConsistent(e)
    : !!(e.prediction.shape && e.prediction.color);
}
export function noteReady(value: string | undefined): boolean {
  return !!value?.trim() && !/^(idk|n\/a|\?+|\.+)$/i.test(value.trim());
}
export function coreComplete(s: Session): boolean {
  return (
    ["self-yellow", "self-green"].every(
      (id) => (s.experiments[id]?.offspring.length ?? 0) >= 100,
    ) &&
    ["cross-1", "cross-2", "cross-3"].every(
      (id) => (s.experiments[id]?.offspring.length ?? 0) >= 100,
    )
  );
}
export function sampleSizePrompt(total?: number): string {
  return `Compare the first 10 with ${total ? `all ${total} offspring` : "your full sample"}. Which percentages changed or stayed stable? Why trust a larger sample more?`;
}
export const noteLabels: Record<string, string> = {
  truebreeding:
    "Which starter appears true breeding for BOTH traits? What did your self-crosses show?",
  cross1:
    "How did Cross 1 compare with your prediction? What might explain the color and shape patterns?",
  cross2:
    "Does Cross 2 fit your proposed alleles? Use the counts to explain or revise your model.",
  sampleSize: sampleSizePrompt(),
  cross3:
    "Compare Cross 2 and Cross 3. What changed, what stayed similar, and what does this tell you?",
  custom:
    "Why did you choose these parents? Explain whether their offspring support your prediction.",
  final:
    "What alleles do you think were in each ORIGINAL starter? Support your claim with evidence from at least two experiments.",
  revision: "What did you change your mind about, and which result changed it?",
  honorsPattern:
    "Which pair of traits looks linked? What pattern in the combinations supports your claim?",
  honorsReason:
    "Why does the recessive tester make the hybrid’s contributions visible?",
  honorsCompare:
    "Compare your calculated RF with your setting. Why might they differ, and what would a larger sample change?",
  honorsMap:
    "What does your RF estimate tell you about how often the two genes are separated?",
};
// Name both appearances equally; the chosen key must not make one the default.
export function predictionTraitText(
  raw: Prediction,
  trait: "shape" | "color",
): string {
  const p = upgradePrediction(raw);
  const first = trait === "shape" ? "round" : "yellow";
  const second = trait === "shape" ? "wrinkled" : "green";
  const value = p[trait];
  const percent = modelReady(p)
    ? modelPercent(
        trait === "shape" ? p.leftShape : p.leftColor,
        trait === "shape" ? p.rightShape : p.rightColor,
        trait === "shape" ? p.shapeDominant : p.colorDominant,
        first,
      )
    : /^\d+%/.test(value)
      ? Number.parseFloat(value)
      : null;
  if (percent === null)
    return value.startsWith("blended")
      ? `An in-between ${trait}`
      : "No prediction recorded";
  if (percent === 100) return `100% ${first}`;
  if (percent === 0) return `100% ${second}`;
  return `${percent}% ${first}, ${100 - percent}% ${second}`;
}

export function predictionLines(raw: Prediction): string[] {
  const p = upgradePrediction(raw);
  if (modelReady(p)) {
    const a = p.shapeDominant === "round" ? "R" : "W",
      b = p.colorDominant === "yellow" ? "Y" : "G";
    return [
      `Your letter choices: ${a} = ${p.shapeDominant}; ${b} = ${p.colorDominant}. Uppercase marks the version you think is dominant.`,
      `Proposed allele pairs — Parent 1: ${compactAlleles(p.leftShape)}${compactAlleles(p.leftColor)}; Parent 2: ${compactAlleles(p.rightShape)}${compactAlleles(p.rightColor)}.`,
      `Model predicts ${predictionTraitText(p, "shape")} · ${predictionTraitText(p, "color")}.`,
      ...(p.attempts ?? []).map((x) => {
        const fieldNames: Record<AlleleField, string> = {
          leftShape: "Selected offspring shape",
          leftColor: "Selected offspring color",
          rightShape: "Other parent shape",
          rightColor: "Other parent color",
        };
        const issueNames: Record<AlleleIssue, string> = {
          "one-copy": "one copy entered",
          "copy-count": "number of copies needed revision",
          notation: "notation needed revision",
          "key-conflict":
            "entry conflicted with the selected key and visible parent",
        };
        return `Earlier allele entry: ${fieldNames[x.field]} = "${x.value}" (${issueNames[x.issue]}). Revised before planting.`;
      }),
    ];
  }
  if (p.reason && !p.shape && !p.color)
    return [`Combination prediction: ${p.reason}`];
  const phrases: Record<string, string> = {
    "100% round": "All round",
    "75% round": "Mostly round",
    "50% round": "About half round, half wrinkled",
    "25% round": "Mostly wrinkled",
    "0% round": "All wrinkled",
    "blended shape": "An in-between shape",
    "100% yellow": "All yellow",
    "75% yellow": "Mostly yellow",
    "50% yellow": "About half yellow, half green",
    "25% yellow": "Mostly green",
    "0% yellow": "All green",
    "blended color": "An in-between color",
  };
  const phrase = (v: string, trait: "shape" | "color") => {
    if (!v) return "(missing)";
    if (!phrases[v]) return v;
    if (v.startsWith("blended")) return phrases[v];
    return `${phrases[v]} (${predictionTraitText(p, trait)})`;
  };
  return [
    `Shape prediction: ${phrase(p.shape, "shape")}`,
    `Color prediction: ${phrase(p.color, "color")}`,
    ...(p.reason ? [`Reason: ${p.reason}`] : []),
  ];
}
export function reportText(s: Session): string {
  const lines = [
    "MENDEL’S GARDEN · 2026",
    `Route: ${s.route === "honors" ? "Honors" : "Regular"}`,
    `Started: ${new Date(s.startedAt).toLocaleString()}`,
    "This report records browser experiments and explanations; it does not verify authorship.",
    "",
    "INITIAL HYPOTHESIS",
    `Color dominance: ${(s.firstInitial ?? s.initial).color || "(missing)"}`,
    `Reason: ${(s.firstInitial ?? s.initial).reason || "(missing)"}`,
    "",
  ];
  Object.values(s.experiments)
    .filter((e) => e.offspring.length)
    .forEach((e) => {
      const c = aggregateCounts(e.offspring);
      const parentText = (p: Seed) =>
        `${phenotype(p).shape} ${phenotype(p).color}${e.linked ? `, ${phenotype(p).height}` : ""} — ${p.origin}`;
      lines.push(
        e.title.toUpperCase(),
        `Parents: ${parentText(e.parents[0])} × ${parentText(e.parents[1])}`,
        ...(e.parents[0].id === e.parents[1].id
          ? ["Self-pollination: both contributions came from the same plant."]
          : []),
        ...predictionLines(e.firstPrediction ?? e.prediction),
        `Offspring counted: ${c.total}`,
        ...Object.entries(c.shapeColor).map(
          ([k, v]) => `${k}: ${v} (${((v / c.total) * 100).toFixed(1)}%)`,
        ),
      );
      if (c.total >= 100) {
        const early = aggregateCounts(e.offspring.slice(0, 10));
        lines.push(
          "FIRST 10 (included in the full sample)",
          ...Object.entries(early.shapeColor).map(
            ([k, v]) => `${k}: ${v}/10 (${v * 10}%)`,
          ),
        );
      }
      if (e.linked)
        lines.push(
          ...(honorsReady(s) ? [`RF setting: ${e.rf}%`] : []),
          "Shape + height",
          ...Object.entries(c.shapeHeight).map(([k, v]) => `${k}: ${v} (${(100 * v / c.total).toFixed(1)}%)`),
          "Color + height",
          ...Object.entries(colorHeightCounts(c)).map(([k, v]) => `${k}: ${v} (${(100 * v / c.total).toFixed(1)}%)`),
        );
      if (e.note) lines.push(`Experiment note: ${e.note}`);
      lines.push("");
    });
  if (s.customReportChoice) {
    const choice = s.customReportChoice;
    lines.push("CUSTOM INVESTIGATION · COMPLETION PATH",
      `Reported cross: ${s.experiments[choice.experimentId]?.title ?? choice.experimentId}`,
      customOutcomeText(choice.outcome),
      ...(choice.outcome === "repeat" ? ["Student continued after the notice that demonstrating a new pattern earns more credit."] : []), "");
  }
  if (s.modelReview) {
    const r = s.modelReview;
    lines.push(
      "BEFORE CROSS 3 · LETTER CHOICES",
      ...predictionLines(r.previous),
      `Decision: ${r.choice}. Letter choices for Cross 3: ${r.shapeDominant} dominant; ${r.colorDominant} dominant.`,
      `Reason: ${r.reason}`,
      "",
    );
  }
  if (s.debrief) {
    lines.push(
      "AFTER CROSS 3 · RECONCILING THE STARTERS",
      "Parent 1 below is the ORIGINAL round yellow starter; Parent 2 is the ORIGINAL wrinkled green starter.",
    );
    s.debrief.attempts.forEach((attempt, i) =>
      lines.push(
        `Submitted model ${i + 1}:`,
        ...predictionLines(attempt.model),
        `Evidence feedback: ${attempt.feedback}`,
      ),
    );
    lines.push(
      ...(s.debrief.explanation ? [`Earlier debrief explanation: ${s.debrief.explanation}`] : []),
      ...traceReport(s),
      `Debrief: ${s.debrief.complete ? "completed" : "in progress"}`,
      "",
    );
  }
  if (s.honorsDecision) {
    const d = s.honorsDecision;
    lines.push("HONORS · WHICH PAIRING IS LINKED?",
      `First recorded choice: ${pairNames[d.pair]}`,
      `Evidence: ${d.reason}`,
      `Sample at decision: ${d.counts.total} offspring`,
      ...([ ["Shape + color", d.counts.shapeColor], ["Shape + height", d.counts.shapeHeight], ["Color + height (from the same recorded sample)", colorHeightCounts(d.counts)] ] as const).flatMap(([label, rows]) =>
        [label, ...Object.entries(rows).map(([key, n]) => `${key}: ${n} (${(100 * n / d.counts.total).toFixed(1)}%)`)]),
      ...(d.priorRfWork ? ["This checkpoint was added after RF work had already begun in this saved investigation."] : []),
      "Model explanation after committing: shape + height are linked; shape + color and color + height assort independently.",
      ...(d.review ? [
        `${d.review.pair === d.pair ? "Kept" : "Revised"} choice: ${pairNames[d.review.pair]}`,
        `Explanation: ${d.review.explanation}`,
      ] : ["Keep/revise explanation: not yet completed"]), "");
  }
  for (const [key, prompt] of Object.entries(noteLabels)) {
    // Retired prompts remain only when an older saved investigation answered them.
    if (
      ["cross2", "cross3", "final", "revision", "honorsPattern", "honorsReason"].includes(key) &&
      !s.notes[key]
    )
      continue;
    if (key.startsWith("honors") && s.route !== "honors" && !s.notes[key])
      continue;
    if (key === "custom" && !s.notes[key]) continue;
    lines.push(key === "sampleSize" ? sampleSizePrompt(s.experiments["cross-2"]?.offspring.length) : prompt, s.notes[key]?.trim() || "(not yet answered)");
    if (s.firstNotes[key] && s.firstNotes[key] !== s.notes[key])
      lines.push(`Earlier response: ${s.firstNotes[key]}`);
    lines.push("");
  }
  if (honorsReady(s))
    lines.push(
      "RF WORK",
      ...(s.route === "regular" ? [
        s.notes.rfResult?.trim()
          ? "Optional honors exploration; separate from the required Biology investigation."
          : "Optional honors exploration: RF calculation not yet entered. The required Biology investigation can still be complete.",
      ] : []),
      `Selected recombinant classes: ${s.notes.rfClasses || "(missing)"}`,
      `Calculation: (${s.notes.rfCount1 || "?"} + ${s.notes.rfCount2 || "?"}) / ${s.notes.rfTotal || "?"} × 100 = ${s.notes.rfResult || "?"}%`,
      `Model note: shape and height are linked by design in this adjustable teaching model; this is not a historical chromosome map.`,
    );
  lines.push(
    "",
    `Core data collection: ${coreComplete(s) ? "complete" : "incomplete"}`,
    `Further experiments are optional.`,
  );
  return lines.join("\n");
}
