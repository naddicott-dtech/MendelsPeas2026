import { useModelAttention } from "./useModelAttention";
import { useState } from "preact/hooks";
import type { ComponentChildren } from "preact";
import { phenotype } from "./genetics";
import { Pea } from "./Garden";
import {
  alleleFieldId,
  compactAlleles,
  modelFieldProblem,
  modelNextStep,
  modelPercent,
  modelReady,
  upgradePrediction,
  type AlleleField,
  type AlleleIssue,
  type Experiment,
  type Prediction,
} from "./state";

type Trait = "shape" | "color";
function goToField(id: string) {
  const node = document.getElementById(id);
  node?.focus({ preventScroll: true });
  node?.scrollIntoView({
    block: "center",
    behavior:
      node.closest(".reduce-motion") ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
  });
}
export function ModelNextAction({ experiment: e }: { experiment: Experiment }) {
  const next = modelNextStep(e);
  const { fields, nudged } = useModelAttention(e, e.phase === "choose");
  const highlight = nudged && fields.some(field => alleleFieldId(e.id, field) === next?.target);
  if (!next) return null;
  return (
    <div class={`model-next-action allele-attention${highlight ? " needs-attention" : ""}`} data-testid="model-next-action">
      <span>Next:</span>
      <button
        type="button"
        class="text-button"
        onClick={() => goToField(next.target)}
      >
        {next.message}
      </button>
    </div>
  );
}
export function ContributionSquare({
  prediction: raw,
  trait,
  animate = false,
}: {
  prediction: Prediction;
  trait: Trait;
  animate?: boolean;
}) {
  const p = upgradePrediction(raw),
    top = compactAlleles(trait === "shape" ? p.leftShape : p.leftColor),
    side = compactAlleles(trait === "shape" ? p.rightShape : p.rightColor);
  const tops = [top[0] ?? "?", top[1] ?? "?"],
    sides = [side[0] ?? "?", side[1] ?? "?"];
  return (
    <div
      class={"contribution-square " + (animate ? "square-in-action" : "")}
      data-testid="contribution-square"
    >
      <p class="square-source">
        Across the top: selected offspring’s contributions
      </p>
      <table class="punnett setup-square">
        <caption class="sr-only">
          {trait} Punnett setup from your hypothesis. Selected offspring across
          the top; other parent down the side.
        </caption>
        <thead>
          <tr>
            <th scope="col" class="square-corner">
              One from each
            </th>
            {tops.map((c, i) => (
              <th scope="col" class={"top-copy top-copy-" + i}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sides.map((c, row) => (
            <tr>
              <th scope="row" class={"side-copy side-copy-" + row}>
                {c}
              </th>
              {tops.map((d, col) => (
                <td
                  data-testid={"pairing-" + row + "-" + col}
                  aria-label={
                    animate
                      ? "Proposed offspring pair " + d + c
                      : "Offspring pair left blank"
                  }
                  style={{ "--pair-delay": 0.4 + (row * 2 + col) * 0.65 + "s" }}
                >
                  {animate && (
                    <span class="joining-pair">
                      <span class="from-top">{d}</span>
                      <span class="from-side">{c}</span>
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p class="square-source">Down the side: other parent’s contributions</p>
    </div>
  );
}
function CopyReminder({ value }: { value: string }) {
  const v = compactAlleles(value);
  return (
    <svg
      class="allele-copy-pie"
      width="58"
      height="58"
      viewBox="0 0 90 90"
      role="img"
      aria-label={
        "Your two proposed copies: " +
        (v[0] ?? "missing") +
        " and " +
        (v[1] ?? "missing")
      }
    >
      <circle
        cx="45"
        cy="45"
        r="36"
        fill="#e7ecd9"
        stroke="#648150"
        stroke-width="2"
      />
      <path d="M45 9A36 36 0 0 1 45 81Z" fill="#faf7e9" />
      <path d="M45 9V81" stroke="#648150" stroke-width="2" />
      <text x="27" y="54">
        {v[0] ?? "?"}
      </text>
      <text x="63" y="54">
        {v[1] ?? "?"}
      </text>
    </svg>
  );
}
export function AlleleModel({
  experiment: e,
  prediction: p,
  onSet,
  onInvalid,
  locked,
  notationHelp,
  dominanceHelp,
}: {
  experiment: Experiment;
  prediction: Prediction;
  onSet: (field: AlleleField, value: string) => void;
  onInvalid: (field: AlleleField, value: string, issue: AlleleIssue) => void;
  locked: boolean;
  notationHelp?: ComponentChildren;
  dominanceHelp?: ComponentChildren;
}) {
  const [active, setActive] = useState<AlleleField>("leftShape"),
    [touched, setTouched] = useState<Partial<Record<AlleleField, boolean>>>({});
  const trait: Trait = active.endsWith("Shape") ? "shape" : "color";
  const copiesFirst =
    typeof location !== "undefined" &&
    new URLSearchParams(location.search).get("modelIntro") === "copies";
  const model = { ...e, prediction: p };
  const { fields: blockedFields, nudged } = useModelAttention(model, !locked);
  const problem = modelFieldProblem(model, active);
  const dominant = trait === "shape" ? p.shapeDominant : p.colorDominant;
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
  return (
    <div class="model-workbench">
      <span class="sr-only" role="status">{nudged ? "Plant is waiting for an allele-field update. The highlighted fields and the Next link beside Plant explain what needs attention." : ""}</span>
      <div class="model-parent-fields">
        {e.parents.map((parent, i) => (
          <fieldset disabled={locked}>
            <legend>
              <Pea seed={parent} size={28} />
              {i ? "Other parent" : "Selected offspring"} ·{" "}
              {phenotype(parent).shape} {phenotype(parent).color}
            </legend>
            <div class="two-fields">
              {(["shape", "color"] as Trait[]).map((t) => {
                const field = ((i ? "right" : "left") +
                    (t === "shape" ? "Shape" : "Color")) as AlleleField,
                  id = alleleFieldId(e.id, field),
                  issue = modelFieldProblem(model, field);
                const show =
                  !locked &&
                  !!issue &&
                  ((nudged && blockedFields.includes(field)) || !!touched[field] ||
                    issue.kind === "key-conflict" ||
                    issue.kind === "notation");
                return (
                  <div class={`gene-entry allele-attention${nudged && blockedFields.includes(field) ? " needs-attention" : ""}`}>
                    <label class="field" for={id}>
                      <span>
                        {t === "shape" ? "Shape alleles" : "Color alleles"}
                      </span>
                      <input
                        id={id}
                        data-testid={id}
                        value={p[field]}
                        disabled={locked}
                        type="text"
                        autoComplete="off"
                        autoCapitalize="off"
                        spellcheck={false}
                        maxLength={16}
                        placeholder="Type your hypothesis"
                        aria-invalid={show ? "true" : undefined}
                        aria-describedby={show ? id + "-feedback" : undefined}
                        onFocus={() => setActive(field)}
                        onInput={(ev) => onSet(field, ev.currentTarget.value)}
                        onBlur={(ev) => {
                          setTouched((old) => ({ ...old, [field]: true }));
                          const check = modelFieldProblem(
                            {
                              ...e,
                              prediction: {
                                ...p,
                                [field]: ev.currentTarget.value,
                              },
                            },
                            field,
                          );
                          if (check && check.kind !== "missing")
                            onInvalid(
                              field,
                              ev.currentTarget.value,
                              check.kind,
                            );
                        }}
                      />
                    </label>
                    {show && (
                      <p
                        class="field-nudge"
                        id={id + "-feedback"}
                        data-testid={id + "-feedback"}
                      >
                        {issue.message}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <aside class="model-guide" aria-label="Your prediction setup">
        <div class="segmented" aria-label="Trait shown in the setup">
          <button
            type="button"
            aria-pressed={trait === "shape"}
            onClick={() =>
              setActive(active.startsWith("left") ? "leftShape" : "rightShape")
            }
          >
            Shape
          </button>
          <button
            type="button"
            aria-pressed={trait === "color"}
            onClick={() =>
              setActive(active.startsWith("left") ? "leftColor" : "rightColor")
            }
          >
            Color
          </button>
        </div>
        <p class="your-key">
          <strong>Your key:</strong> {letter} = {dominant} (dominant);{" "}
          {letter.toLowerCase()} = {recessive}.
        </p>
        {copiesFirst ? (
          <div class="copy-first-setup" data-testid="copy-first-setup">
            {(["left", "right"] as const).map((side) => (
              <div>
                <span>
                  {side === "left" ? "Selected offspring" : "Other parent"}
                </span>
                <CopyReminder
                  value={
                    p[
                      (side +
                        (trait === "shape" ? "Shape" : "Color")) as AlleleField
                    ]
                  }
                />
              </div>
            ))}
          </div>
        ) : (
          <ContributionSquare prediction={p} trait={trait} />
        )}
        <p class="setup-note">
          {copiesFirst
            ? "Each parent has two copies. It passes on one. After planting, watch the contributions pair up."
            : "Keep the middle blank for now. After you plant, watch what your letters predict."}
        </p>
        {!locked && problem && (
          <div
            class="shared-model-hint"
            data-testid="shared-model-hint"
            role="status"
          >
            {problem.kind === "one-copy" && <CopyReminder value={p[active]} />}
            <div>
              <strong>{problem.message}</strong>
              <p>{problem.explanation}</p>
              {problem.kind === "notation" && notationHelp}
              {problem.kind === "key-conflict" && dominanceHelp}
            </div>
          </div>
        )}
        {!problem && (
          <p class="setup-note">
            Each parent can pass on one of its two copies.
          </p>
        )}
      </aside>
    </div>
  );
}
export function HypothesisInAction({
  experiment: e,
}: {
  experiment: Experiment;
}) {
  const p = upgradePrediction(e.firstPrediction ?? e.prediction),
    [trait, setTrait] = useState<Trait>("shape"),
    [replay, setReplay] = useState(0);
  if (!modelReady(p)) return null;
  const percent = modelPercent(
    trait === "shape" ? p.leftShape : p.leftColor,
    trait === "shape" ? p.rightShape : p.rightColor,
    trait === "shape" ? p.shapeDominant : p.colorDominant,
    trait === "shape" ? "round" : "yellow",
  );
  return (
    <aside class="hypothesis-in-action" data-testid="hypothesis-in-action">
      <span class="eyebrow">Your hypothesis · not revealed plant genes</span>
      <h3>Your predicted letters in action</h3>
      <div class="segmented" aria-label="Watch a trait prediction">
        <button
          aria-pressed={trait === "shape"}
          onClick={() => setTrait("shape")}
        >
          Shape
        </button>
        <button
          aria-pressed={trait === "color"}
          onClick={() => setTrait("color")}
        >
          Color
        </button>
      </div>
      <div key={e.id + "-" + trait + "-" + replay}>
        <ContributionSquare prediction={p} trait={trait} animate />
        <p class="pairing-explanation">
          Each box receives one copy from each parent. All four pairings are
          equally likely.
        </p>
        <p class="animated-model-result" data-testid="animated-model-result">
          <strong>Your model predicts</strong>
          <span>
            {percent}% {trait === "shape" ? "round" : "yellow"} ·{" "}
            {100 - (percent ?? 0)}% {trait === "shape" ? "wrinkled" : "green"}
          </span>
        </p>
      </div>
      <p class="small muted">
        These are predicted possibilities. The garden’s actual offspring will
        test your idea.
      </p>
      <button
        type="button"
        class="text-button"
        onClick={() => setReplay((n) => n + 1)}
      >
        Replay my prediction
      </button>
    </aside>
  );
}
