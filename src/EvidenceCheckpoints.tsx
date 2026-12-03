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
}: {
  session: Session;
  full?: boolean;
}) {
  const ids = full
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
    <div class="evidence-strip" data-testid="evidence-strip">
      {ids.map((id) => {
        const e = s.experiments[id];
        if (!e) return null;
        const c = aggregateCounts(e.offspring);
        return (
          <article>
            <strong>{labels[id]}</strong>
            <span>{c.total} offspring</span>
            <p>
              {c.shape.round} round · {c.shape.wrinkled} wrinkled
              <br />
              {c.color.yellow} yellow · {c.color.green} green
            </p>
          </article>
        );
      })}
    </div>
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
      <EvidenceStrip session={s} />
      {s.modelReview ? (
        <div class="checkpoint">
          <strong>
            Recorded:{" "}
            {s.modelReview.choice === "keep" ? "keep my key" : "revise my key"}
          </strong>
          <p>{s.modelReview.reason}</p>
          <p>
            Next key: {s.modelReview.shapeDominant} dominant;{" "}
            {s.modelReview.colorDominant} dominant. Your earlier guesses stay in
            your report.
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
            label="Which result supports your decision—or leaves you unsure? Explain what you are keeping or changing."
            value={s.notes.reviewReason ?? ""}
            onChange={(v) => setNote("reviewReason", v)}
          />
          <p class="small muted">
            Continue records this decision. Cross 3 has a different child: you
            will still choose that child’s allele pairs.
          </p>
        </>
      )}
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
      <EvidenceStrip session={s} full />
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
          setModel(trait === "Shape" ? "shapeDominant" : "colorDominant", value)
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
                      onInput={(ev) => setModel(field, ev.currentTarget.value)}
                      aria-invalid={problem && p[field] ? "true" : undefined}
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
          Choose both dominance ideas and enter two copies for each trait in
          both starters.
        </p>
      )}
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
        <div class="debrief-explain">
          <p>
            <strong>Your starter model:</strong> {p.leftShape}
            {p.leftColor} × {p.rightShape}
            {p.rightColor}. The original yellow starter can pass Y or y; the
            green starter passes y. Each plant passes only one of its two copies
            for each gene.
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
      )}
    </section>
  );
}
