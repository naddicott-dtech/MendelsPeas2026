import { useState } from "preact/hooks";
import { Pea } from "./Garden";
import { aggregateCounts } from "./genetics";
import { Help, SelectField, TextAnswer } from "./Widgets";
import {
  alleleFields,
  coreComplete,
  coreSeeds,
  getExperiment,
  makeExperiment,
  modelFieldProblem,
  modelReady,
  noteReady,
  sampleSizePrompt,
  predictionLines,
  upgradePrediction,
  type Prediction,
  type Session,
} from "./state";
import {
  debriefModelChecked,
  finishDebrief,
  initialDebrief,
  submitDebrief,
} from "./inquiry";

type Setter = (update: (s: Session) => Session) => void;
export function EvidenceStrip({
  session: s,
  full = false,
  testId = "evidence-strip",
  laterCross,
  onSelectCross,
}: {
  session: Session;
  full?: boolean;
  testId?: string;
  laterCross?: string;
  onSelectCross?: (value: string) => void;
}) {
  const ids = laterCross
    ? ["self-yellow", "self-green", laterCross]
    : full
      ? ["self-yellow", "self-green", "cross-1", "cross-2", "cross-3"]
      : ["self-yellow", "self-green", "cross-2"];
  const labels: Record<string, string> = {
    "self-yellow": "Yellow starter · self-cross",
    "self-green": "Green starter · self-cross",
    "cross-1": "Cross 1 · original starters",
    "cross-2": "Cross 2 · yellow child + green starter",
    "cross-3": "Cross 3 · green child + green starter",
  };
  return (
    <aside class="nearby-evidence" data-testid={testId}>
      <table class="compact-evidence">
        <caption>
          Your collected evidence
          {laterCross && (
            <label class="evidence-cross">
              Compare starter tests with
              <select
                aria-label="Later cross to reference"
                data-testid="writing-evidence-cross"
                value={laterCross}
                onChange={(ev) => onSelectCross?.(ev.currentTarget.value)}
              >
                <option value="cross-1">Cross 1</option>
                <option value="cross-2">Cross 2</option>
                <option value="cross-3">Cross 3</option>
              </select>
            </label>
          )}
        </caption>
        <thead>
          <tr>
            <th scope="col">Experiment</th>
            <th scope="col">Shape</th>
            <th scope="col">Color</th>
          </tr>
        </thead>
        <tbody>
          {ids.map((id) => {
            const e = s.experiments[id];
            if (!e) return null;
            const c = aggregateCounts(e.offspring);
            return (
              <tr>
                <th scope="row">
                  {labels[id]}
                  <small>{c.total} offspring</small>
                </th>
                <td>
                  <span>
                    <strong>{c.shape.round}</strong> round
                  </span>
                  <span>
                    <strong>{c.shape.wrinkled}</strong> wrinkled
                  </span>
                </td>
                <td>
                  <span>
                    <strong>{c.color.yellow}</strong> yellow
                  </span>
                  <span>
                    <strong>{c.color.green}</strong> green
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </aside>
  );
}
export function SamplingReflection({
  session: s,
  onChange,
}: {
  session: Session;
  onChange: (value: string) => void;
}) {
  const e = getExperiment(s, "cross-2"),
    all = aggregateCounts(e.offspring),
    first = aggregateCounts(e.offspring.slice(0, 10));
  return (
    <section class="sampling-reflection">
      <h3>What changes with a larger sample?</h3>
      <div class="evidence-and-task">
        <aside class="nearby-evidence">
          <table class="compact-evidence" data-testid="sampling-evidence">
            <caption>
              Cross 2 · the first ten are included in the full sample
            </caption>
            <thead>
              <tr>
                <th scope="col">Appearance</th>
                <th scope="col">First 10</th>
                <th scope="col">All {all.total}</th>
              </tr>
            </thead>
            <tbody>
              {(["round", "wrinkled", "yellow", "green"] as const).map(
                (appearance) => {
                  const trait =
                    appearance === "round" || appearance === "wrinkled"
                      ? "shape"
                      : "color";
                  const small = (first[trait] as Record<string, number>)[
                      appearance
                    ],
                    large = (all[trait] as Record<string, number>)[appearance];
                  return (
                    <tr>
                      <th scope="row">{appearance}</th>
                      <td>
                        <strong>{small * 10}%</strong>
                        <small>{small}/10</small>
                      </td>
                      <td>
                        <strong>
                          {((large / all.total) * 100).toFixed(1)}%
                        </strong>
                        <small>
                          {large}/{all.total}
                        </small>
                      </td>
                    </tr>
                  );
                },
              )}
            </tbody>
          </table>
        </aside>
        <div class="checkpoint-task">
          <TextAnswer
            id="answer-sampleSize"
            label={sampleSizePrompt(all.total)}
            value={s.notes.sampleSize ?? ""}
            onChange={onChange}
            error={s.notes.sampleSize?.trim() && !noteReady(s.notes.sampleSize)
              ? "A placeholder alone does not describe your thinking. Name a percentage that changed or stayed similar, then say what you think a larger sample changes."
              : undefined}
          />
          <Help topic="sampling" label="Thinking about sample size" />
        </div>
      </div>
    </section>
  );
}
function KeyFields({
  prefix,
  shape,
  color,
  disabled,
  onChange,
}: {
  prefix: string;
  shape: string;
  color: string;
  disabled?: boolean;
  onChange: (trait: "Shape" | "Color", value: string) => void;
}) {
  return (
    <div class="two-fields">
      <SelectField
        id={prefix + "-shape"}
        label="Shape dominance idea"
        value={shape}
        disabled={disabled}
        onChange={(v) => onChange("Shape", v)}
        options={[
          ["round", "Round · R/r"],
          ["wrinkled", "Wrinkled · W/w"],
        ]}
      />
      <SelectField
        id={prefix + "-color"}
        label="Color dominance idea"
        value={color}
        disabled={disabled}
        onChange={(v) => onChange("Color", v)}
        options={[
          ["yellow", "Yellow · Y/y"],
          ["green", "Green · G/g"],
        ]}
      />
    </div>
  );
}
export function ModelReview({
  session: s,
  setSession,
}: {
  session: Session;
  setSession: Setter;
}) {
  const e = getExperiment(s, "cross-2"),
    p = upgradePrediction(e.firstPrediction ?? e.prediction);
  const setNote = (key: string, value: string) =>
    setSession((prev) => ({ ...prev, notes: { ...prev.notes, [key]: value } }));
  return (
    <section class="model-review" data-testid="model-review">
      <h2>Before Cross 3: keep or revise?</h2>
      <p>
        A matching result supports a model, but one cross may fit more than one
        explanation. Check it against your earlier evidence.
      </p>
      <details class="recorded-prediction" open>
        <summary>Your recorded Cross 2 model</summary>
        {predictionLines(p)
          .slice(0, 3)
          .map((line) => (
            <p>{line}</p>
          ))}
      </details>
      <div class="evidence-and-task">
        <EvidenceStrip session={s} />
        <div class="checkpoint-task">
          {s.modelReview ? (
            <div class="checkpoint">
              <strong>
                Recorded:{" "}
                {s.modelReview.choice === "keep"
                  ? "keep my key"
                  : "revise my key"}
              </strong>
              <p>{s.modelReview.reason}</p>
              <p>
                Next key: {s.modelReview.shapeDominant} dominant;{" "}
                {s.modelReview.colorDominant} dominant. Your earlier guesses
                stay in your report.
              </p>
            </div>
          ) : (
            <>
              <fieldset>
                <legend>What will you do with your letter key?</legend>
                <div class="two-fields">
                  {[
                    ["keep", "Keep my key and test it again"],
                    ["revise", "Revise my dominance idea"],
                  ].map(([value, label]) => (
                    <label class="radio-choice">
                      <input
                        type="radio"
                        name="review-choice"
                        id={"review-" + value}
                        data-testid={"review-" + value}
                        checked={s.notes.reviewChoice === value}
                        onChange={() =>
                          setSession((prev) => ({
                            ...prev,
                            notes: {
                              ...prev.notes,
                              reviewChoice: value,
                              reviewShape:
                                prev.notes.reviewShape || p.shapeDominant,
                              reviewColor:
                                prev.notes.reviewColor || p.colorDominant,
                            },
                          }))
                        }
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>
              {s.notes.reviewChoice === "revise" && (
                <KeyFields
                  prefix="review"
                  shape={s.notes.reviewShape ?? ""}
                  color={s.notes.reviewColor ?? ""}
                  onChange={(trait, value) => setNote("review" + trait, value)}
                />
              )}
              <TextAnswer
                id="review-reason"
                label="Pick one experiment. What did your current idea lead you to expect? What happened? If you don’t know how to predict this yet, say so; name the step you need help with if you can."
                placeholder="Name the experiment you are thinking about. A comparison or an honest uncertainty is useful."
                value={s.notes.reviewReason ?? ""}
                onChange={(v) => setNote("reviewReason", v)}
                error={s.notes.reviewReason?.trim() && !noteReady(s.notes.reviewReason)
                  ? "“idk” alone doesn’t locate the difficulty. You can write “I don’t know how to predict this yet.” Name the experiment or step you need help with if you can."
                  : undefined}
              />
              <p class="small muted">
                Continue records this decision. Cross 3 has a different child:
                you will still choose that child’s allele pairs.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
export function DebriefPanel({
  session: s,
  setSession,
}: {
  session: Session;
  setSession: Setter;
}) {
  const [evidenceCross, setEvidenceCross] = useState("cross-3");
  const d = s.debrief ?? initialDebrief(s),
    p = d.model;
  const experiment = {
    ...makeExperiment("debrief", "Original starters", coreSeeds()),
    prediction: p,
  };
  const last = d.attempts.at(-1),
    checked = debriefModelChecked(s);
  const setModel = (field: keyof Prediction, value: string) =>
    setSession((prev) => {
      const current = prev.debrief ?? initialDebrief(prev);
      return current.complete
        ? prev
        : {
            ...prev,
            debrief: {
              ...current,
              model: { ...current.model, [field]: value },
            },
          };
    });
  if (d.complete)
    return (
      <section class="checkpoint" data-testid="debrief-complete">
        <h2>Your evidence-based model is recorded.</h2>
        <p>
          Original round yellow:{" "}
          <strong>
            {p.leftShape}
            {p.leftColor}
          </strong>
          . Original wrinkled green:{" "}
          <strong>
            {p.rightShape}
            {p.rightColor}
          </strong>
          .
        </p>
        <p>{d.explanation}</p>
        <p class="small">
          Your earlier guesses and revisions remain in your report.
        </p>
      </section>
    );
  return (
    <section
      class="reflection integrated-debrief"
      data-testid="integrated-debrief"
    >
      <span class="eyebrow">Bring the experiments together</span>
      <h2>One model for all your evidence.</h2>
      <p>
        Before your own investigation, explain the two{" "}
        <strong>original starters</strong>. These are not the Cross 2 or Cross 3
        children. Your first submitted answer stays in the record if you revise
        it.
      </p>
      {!coreComplete(s) && (
        <p class="checkpoint" role="status">
          This older investigation is missing some required samples. Use the
          stages above to collect at least 100 offspring in each starter test
          and Crosses 1–3, then return here. Your existing work is saved.
        </p>
      )}
      <details
        class="starter-model-work"
        open={!checked}
        data-testid="starter-model-work"
      >
        <summary>
          {checked
            ? `Starter model checked: ${p.leftShape}${p.leftColor} × ${p.rightShape}${p.rightColor} · review or edit`
            : "Build your original-starter model"}
        </summary>
        <div class="evidence-and-task">
          <EvidenceStrip session={s} full testId="debrief-model-evidence" />
          <div class="checkpoint-task">
            <details>
              <summary>Review my Cross 3 prediction</summary>
              {predictionLines(
                getExperiment(s, "cross-3").firstPrediction ??
                  getExperiment(s, "cross-3").prediction,
              ).map((line) => (
                <p>{line}</p>
              ))}
            </details>
            <KeyFields
              prefix="debrief"
              shape={p.shapeDominant}
              color={p.colorDominant}
              onChange={(trait, value) =>
                setModel(
                  trait === "Shape" ? "shapeDominant" : "colorDominant",
                  value,
                )
              }
            />
            <div class="two-fields debrief-parents">
              {coreSeeds().map((seed, i) => (
                <fieldset>
                  <legend>
                    <Pea seed={seed} size={32} />
                    Original {i ? "wrinkled green" : "round yellow"} starter
                  </legend>
                  {(["Shape", "Color"] as const).map((trait) => {
                    const field = ((i ? "right" : "left") +
                      trait) as (typeof alleleFields)[number];
                    const problem = modelFieldProblem(experiment, field);
                    return (
                      <div>
                        <label class="field" for={"debrief-" + field}>
                          <span>{trait} alleles</span>
                          <input
                            id={"debrief-" + field}
                            data-testid={"debrief-" + field}
                            value={p[field]}
                            autoComplete="off"
                            autoCapitalize="off"
                            spellcheck={false}
                            maxLength={16}
                            placeholder="Two copies"
                            onInput={(ev) =>
                              setModel(field, ev.currentTarget.value)
                            }
                            aria-invalid={
                              problem && p[field] ? "true" : undefined
                            }
                            aria-describedby={
                              problem && p[field]
                                ? "debrief-" + field + "-hint"
                                : undefined
                            }
                          />
                        </label>
                        {problem && p[field] && (
                          <p class="small" id={"debrief-" + field + "-hint"}>
                            {problem.message}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </fieldset>
              ))}
            </div>
            <div class="help-row">
              <Help topic="allele" label="Two copies, one contribution" />
              <Help topic="dominance" label="Dominant and recessive" />
            </div>
            <button
              class="button primary"
              data-testid="check-starter-model"
              disabled={!coreComplete(s) || !modelReady(p) || checked}
              onClick={() => setSession(submitDebrief)}
            >
              Check against my evidence
            </button>
            {!modelReady(p) && (
              <p class="gate-hint">
                Choose both dominance ideas and enter two copies for each trait
                in both starters.
              </p>
            )}
          </div>
        </div>
      </details>
      {last && (
        <>
          <div class="checkpoint" role="status" data-testid="debrief-feedback">
            <strong>
              {JSON.stringify(last.model) === JSON.stringify(p)
                ? last.feedback
                : "You changed your model. Check it again to compare this version with the evidence."}
            </strong>
          </div>
          <details
            class="evidence-walkthrough"
            key={checked ? "checked-guide" : "attempt-guide"}
          >
            <summary>Walk me through the evidence</summary>
            <p>
              <strong>Color:</strong> two yellow-only copies could never produce
              a green child. The yellow starter needs a hidden green version:
              Yy. With two different copies it still looks yellow, so yellow is
              dominant. The green starter is yy.
            </p>
            <p>
              <strong>Shape:</strong> the wrinkled starter breeds true, yet its
              children with the round starter are round. Round is dominant. RR
              in the round starter and rr in the wrinkled starter explain the
              all-round Cross 1, followed by roughly half round in each tester
              cross.
            </p>
            <p>
              A finite sample cannot prove a plant will always breed true. These
              are the starter genotypes used by this simulation, and they
              account for the patterns you collected.
            </p>
            <p>
              Each Cross 1 child receives R from the round starter and r from
              the wrinkled starter. Yellow children are Yy; green children are
              yy. That explains why Cross 2 can give both colors, while Cross 3
              gives green only.
            </p>
            <p>
              Within this model, a wrinkled green pea has only one possible
              genotype: rryy. Different wrinkled green seeds are still different
              individuals. Dominance does not mean common.
            </p>
          </details>
        </>
      )}
      {checked && (
        <div class="evidence-and-task debrief-writing">
          <EvidenceStrip
            session={s}
            laterCross={evidenceCross}
            onSelectCross={setEvidenceCross}
            testId="debrief-writing-evidence"
          />
          <div class="debrief-explain checkpoint-task">
            <p>
              <strong>Your checked starters:</strong> {p.leftShape}
              {p.leftColor} × {p.rightShape}
              {p.rightColor}.
            </p>
            <TextAnswer
              id="debrief-explanation"
              label="Use a starter-test result and a later cross to explain your letters. What did you keep or change from your earlier model, and why?"
              value={d.explanation}
              onChange={(value) =>
                setSession((prev) => ({
                  ...prev,
                  debrief: {
                    ...(prev.debrief ?? initialDebrief(prev)),
                    explanation: value,
                  },
                }))
              }
            />
            <button
              class="button primary"
              data-testid="finish-debrief"
              disabled={!noteReady(d.explanation)}
              onClick={() => setSession(finishDebrief)}
            >
              Record my explanation
            </button>
            <p class="small muted">
              One short explanation is enough. An early guess can be wrong;
              explain what the evidence changed or supported.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
