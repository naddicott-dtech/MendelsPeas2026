import { useEffect, useRef, useState } from "preact/hooks";
import type { ComponentChildren } from "preact";
import { aggregateCounts, phenotype, type Seed } from "./genetics";
import { Garden, Pea } from "./Garden";
import { Lineage, CrossOrigin } from "./Lineage";
import {
  modelPercent,
  upgradePrediction,
  compactAlleles,
  alleleIssue,
  type AlleleIssue,
  type AlleleField,
  modelReady,
  ordinaryPredictionReady,
  type Experiment,
  type Prediction,
  type Session,
} from "./state";

export function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ComponentChildren;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog ref={ref} onCancel={close} aria-labelledby="dialog-title">
      <div class="dialog-head">
        <h2 id="dialog-title">{title}</h2>
        <button onClick={close} aria-label="Close dialog" class="icon-button">
          ×
        </button>
      </div>
      {children}
      <button onClick={close} class="button">
        Back to the garden
      </button>
    </dialog>
  );
}
export const helpText: Record<
  string,
  { title: string; body: ComponentChildren }
> = {
  allele: {
    title: "Alleles: versions of a gene",
    body: (
      <>
        <p>
          A plant has two copies of each gene we are studying, one inherited
          from each parent. Different versions of a gene are called{" "}
          <strong>alleles</strong>.
        </p>
        <p>
          Each pollen cell or egg receives one copy. A new seed receives one
          from each parent, so it has two again.
        </p>
        <p>
          In Pigeonetics, you chose the contribution. Here, chance chooses it.
          You choose which parents to cross.
        </p>
      </>
    ),
  },
  dominance: {
    title: "Dominant does not mean common",
    body: (
      <>
        <p>
          For the simple traits in this model, a <strong>dominant</strong>{" "}
          allele determines the appearance when the two copies differ. The other
          allele is still present and can still be inherited.
        </p>
        <p>
          A recessive appearance occurs when both copies are recessive. This
          says nothing about which appearance is more common in a shop or a
          population.
        </p>
        <p>
          Your task is to use the experiments to decide which pea appearances
          are dominant.
        </p>
      </>
    ),
  },
  truebreeding: {
    title: "What does true breeding tell us?",
    body: (
      <>
        <p>
          A true-breeding plant produces the same appearance for a trait when it
          self-pollinates. In this model, it has two matching copies: it is{" "}
          <strong>homozygous</strong>.
        </p>
        <p>
          That could mean two dominant copies OR two recessive copies. True
          breeding alone does not tell you which.
        </p>
        <p>
          A small sample can happen to look uniform. More offspring give
          stronger evidence.
        </p>
      </>
    ),
  },
  notation: {
    title: "Letters describe your hypothesis",
    body: (
      <>
        <p>
          Use the same letter for both versions of one gene. Uppercase means the
          version you think is dominant; lowercase means the version you think
          is recessive.
        </p>
        <p>
          If you choose W for wrinkled, <strong>WW and Ww</strong> predict
          wrinkled; <strong>ww</strong> predicts round. If you choose R for
          round, <strong>RR and Rr</strong> predict round; <strong>rr</strong>{" "}
          predicts wrinkled.
        </p>
        <p>
          The garden still follows its own hidden genes. Your letter choices
          change your prediction, not the experiment.
        </p>
      </>
    ),
  },
  sampling: {
    title: "A prediction is not a promise",
    body: (
      <>
        <p>
          50% means an equal chance for each offspring. It does not mean every
          second pea must have that appearance.
        </p>
        <p>
          With more offspring, proportions usually settle closer to the expected
          pattern. They do not have to match it exactly.
        </p>
        <p>
          Repeated small differences can be chance. A persistent large mismatch
          may mean your allele model needs revision.
        </p>
      </>
    ),
  },
  pedigree: {
    title: "Follow the seed",
    body: (
      <>
        <p>
          A pea is a seed: it contains the offspring plant. Planting it makes
          that offspring the next parent.
        </p>
        <p>
          “From Cross 1” tells you where a selected offspring came from.
          “Starting seed” means you are reusing the original stock.
        </p>
        <p>
          Two seeds that look alike may carry different hidden genes. Saved
          seeds keep their own inherited genes each time you use them.
        </p>
      </>
    ),
  },
  model: {
    title: "About this teaching model",
    body: (
      <>
        <p>
          This simulation models two alleles per gene, complete dominance,
          random transmission, and equal survival. Real inheritance can be more
          complicated.
        </p>
        <p>
          In the two-trait garden, shape and color assort independently. Honors
          adds height and an adjustable linkage between shape and height. This
          is a deliberately configured teaching model, not a reconstruction of
          Mendel’s chromosome map.
        </p>
        <p>
          Answers stay in this browser. There are no accounts, trackers, or
          response uploads. Copy or download your report to submit it. A browser
          report does not certify authorship.
        </p>
      </>
    ),
  },
  linkage: {
    title: "Why count combinations?",
    body: (
      <>
        <p>
          Genes on the same chromosome can travel together. Crossing over can
          make a new combination of alleles.
        </p>
        <p>
          The honors hybrid inherited <strong>round + tall</strong> together and{" "}
          <strong>wrinkled + short</strong> together. In this testcross,{" "}
          <strong>round + short</strong> and <strong>wrinkled + tall</strong>{" "}
          identify recombinant contributions.
        </p>
        <p>
          The recessive tester supplies a recessive copy at each gene, so each
          offspring’s appearance reveals the hybrid’s contribution.
        </p>
        <div class="chromosome-pair">
          <span>R ━━━━━ T</span>
          <span>r ━━━━━ t</span>
        </div>
        <p>
          RF is the fraction of offspring with recombinant combinations,
          expressed as a percentage. 0% means no recombination in this model;
          50% behaves like independent assortment. Neither makes two loci
          literally the same gene or proves they are on different chromosomes.
        </p>
      </>
    ),
  },
};
export function Help({ topic, label }: { topic: string; label?: string }) {
  const [open, setOpen] = useState(false);
  const h = helpText[topic];
  return (
    <>
      <button
        type="button"
        class="help-button"
        onClick={() => setOpen(true)}
        aria-label={`Help: ${label ?? h.title}`}
      >
        <span aria-hidden="true">?</span>
        {label ?? h.title}
      </button>
      {open && (
        <Modal title={h.title} close={() => setOpen(false)}>
          {h.body}
        </Modal>
      )}
    </>
  );
}
export function TextAnswer({
  label,
  value,
  onChange,
  id,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  id: string;
  placeholder?: string;
}) {
  return (
    <label class="field" for={id}>
      <span>{label}</span>
      <textarea
        id={id}
        data-testid={id}
        rows={3}
        value={value}
        onInput={(ev) => onChange(ev.currentTarget.value)}
        placeholder={
          placeholder ??
          "Explain what you think. A specific uncertainty is useful, too."
        }
      />
    </label>
  );
}
export function SelectField({
  label,
  value,
  onChange,
  id,
  options,
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  id: string;
  options: [string, string][];
  disabled?: boolean;
}) {
  return (
    <label class="field" for={id}>
      <span>{label}</span>
      <select
        id={id}
        data-testid={id}
        value={value}
        onChange={(ev) => onChange(ev.currentTarget.value)}
        disabled={disabled}
      >
        <option value="">Choose a prediction</option>
        {options.map(([v, l]) => (
          <option value={v}>{l}</option>
        ))}
      </select>
    </label>
  );
}
const shapeOptions: [string, string][] = [
  ["100% round", "All round"],
  ["75% round", "Mostly round"],
  ["50% round", "About half round, half wrinkled"],
  ["25% round", "Mostly wrinkled"],
  ["0% round", "All wrinkled"],
  ["blended shape", "An in-between shape"],
];
const colorOptions: [string, string][] = [
  ["100% yellow", "All yellow"],
  ["75% yellow", "Mostly yellow"],
  ["50% yellow", "About half yellow, half green"],
  ["25% yellow", "Mostly green"],
  ["0% yellow", "All green"],
  ["blended color", "An in-between color"],
];
function GeneChoice({
  name,
  value,
  onChange,
  letter,
  disabled,
  onInvalid,
}: {
  name: string;
  value: string;
  onChange: (v: string) => void;
  letter: string;
  disabled: boolean;
  onInvalid: (value: string, issue: AlleleIssue) => void;
}) {
  const [touched, setTouched] = useState(false);
  const issue = alleleIssue(value, letter),
    show = touched && !disabled && !!issue;
  const trait = name.includes("shape") ? "shape" : "color",
    clean = compactAlleles(value);
  return (
    <div class="gene-entry">
      <label class="field" for={name}>
        <span>{trait === "shape" ? "Shape alleles" : "Color alleles"}</span>
        <input
          id={name}
          data-testid={name}
          value={value}
          disabled={disabled}
          type="text"
          autoComplete="off"
          autoCapitalize="off"
          spellcheck={false}
          maxLength={16}
          placeholder="Type your hypothesis"
          aria-invalid={show ? "true" : undefined}
          aria-describedby={show ? name + "-feedback" : undefined}
          onInput={(ev) => onChange(ev.currentTarget.value)}
          onBlur={(ev) => {
            setTouched(true);
            const problem = alleleIssue(ev.currentTarget.value, letter);
            if (problem) onInvalid(ev.currentTarget.value, problem);
          }}
        />
      </label>
      {show && (
        <div
          class="allele-feedback"
          id={name + "-feedback"}
          data-testid={name + "-feedback"}
          role="status"
        >
          {issue !== "notation" && (
            <svg
              class="allele-copy-pie"
              width="90"
              height="90"
              viewBox="0 0 90 90"
              role="img"
              aria-label={
                "Your proposed " +
                trait +
                " alleles: " +
                (clean[0] ?? "missing") +
                " and " +
                (clean[1] ?? "missing second copy")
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
                {clean[0] ?? "?"}
              </text>
              <text x="63" y="54">
                {clean[1] ?? "?"}
              </text>
            </svg>
          )}
          <div>
            {issue === "one-copy" ? (
              <>
                <strong>One letter shows only one copy.</strong>
                <p>
                  A plant has two copies of this gene, one from each parent.
                  Think of the two contributions in Pigeonetics. Add the second
                  allele; it can be the same version or a different one.
                </p>
              </>
            ) : issue === "copy-count" ? (
              <>
                <strong>Count the copies for just this trait.</strong>
                <p>
                  This model gives a plant two copies of the {trait} gene: one
                  from each parent. Use the other field for the other trait.
                </p>
              </>
            ) : (
              <>
                <strong>Keep your gene letters consistent.</strong>
                <p>
                  You chose {letter}/{letter.toLowerCase()} for {trait}. Use
                  those letters here, keeping the case you intend. Letters from
                  a different gene belong in its own field.
                </p>
              </>
            )}
            <small>
              This checks how your model is written—not which alleles the pea
              really carries.
            </small>
          </div>
        </div>
      )}
    </div>
  );
}
export function PredictionEditor({
  experiment: e,
  onChange,
}: {
  experiment: Experiment;
  onChange: (e: Experiment) => void;
}) {
  const p = upgradePrediction(e.prediction),
    locked = e.phase !== "choose";
  const set = (key: keyof Prediction, v: string) =>
    onChange({ ...e, prediction: { ...p, [key]: v } });
  const record = (field: AlleleField, value: string, issue: AlleleIssue) => {
    const attempts = p.attempts ?? [];
    if (
      !attempts.some(
        (x) => x.field === field && x.value === value && x.issue === issue,
      )
    )
      onChange({
        ...e,
        prediction: {
          ...p,
          [field]: value,
          attempts: [...attempts, { field, value, issue }],
        },
      });
  };
  const isModel = e.id === "cross-2" || e.id === "cross-3";
  const a = p.shapeDominant === "wrinkled" ? "W" : "R",
    b = p.colorDominant === "green" ? "G" : "Y";
  const content = (
    <section class="prediction" aria-label="Your prediction">
      <div class="section-heading">
        <h3>
          {locked ? "Your recorded prediction" : "Predict before planting"}
        </h3>
        <Help
          topic={isModel ? "notation" : "allele"}
          label={isModel ? "Letter help" : "Allele help"}
        />
      </div>
      {isModel ? (
        <>
          <p class="muted">
            Build a hypothesis. These letters describe what <em>you think</em>{" "}
            is inside the parents.
          </p>
          <div class="two-fields">
            <SelectField
              label="I think this shape is dominant"
              id={`${e.id}-shape-dominant`}
              value={p.shapeDominant}
              onChange={(v) => set("shapeDominant", v)}
              disabled={locked}
              options={[
                ["round", "Round · use R/r"],
                ["wrinkled", "Wrinkled · use W/w"],
              ]}
            />
            <SelectField
              label="I think this color is dominant"
              id={`${e.id}-color-dominant`}
              value={p.colorDominant}
              onChange={(v) => set("colorDominant", v)}
              disabled={locked}
              options={[
                ["yellow", "Yellow · use Y/y"],
                ["green", "Green · use G/g"],
              ]}
            />
          </div>
          {p.shapeDominant &&
            p.colorDominant &&
            e.parents.map((parent, i) => (
              <fieldset disabled={locked}>
                <legend>
                  {i ? "Other parent" : "Selected offspring"} ·{" "}
                  {phenotype(parent).shape} {phenotype(parent).color}
                </legend>
                <div class="two-fields">
                  <GeneChoice
                    name={`${e.id}-${i ? "right" : "left"}-shape`}
                    value={i ? p.rightShape : p.leftShape}
                    onChange={(v) => set(i ? "rightShape" : "leftShape", v)}
                    letter={a}
                    onInvalid={(value, issue) =>
                      record(i ? "rightShape" : "leftShape", value, issue)
                    }
                    disabled={locked}
                  />
                  <GeneChoice
                    name={`${e.id}-${i ? "right" : "left"}-color`}
                    value={i ? p.rightColor : p.leftColor}
                    onChange={(v) => set(i ? "rightColor" : "leftColor", v)}
                    letter={b}
                    onInvalid={(value, issue) =>
                      record(i ? "rightColor" : "leftColor", value, issue)
                    }
                    disabled={locked}
                  />
                </div>
              </fieldset>
            ))}
          {modelReady(p) && (
            <div class="model-prediction" data-testid="model-prediction">
              <strong>Your model predicts</strong>
              <span>
                {modelPercent(
                  p.leftShape,
                  p.rightShape,
                  p.shapeDominant,
                  "round",
                )}
                % round ·{" "}
                {modelPercent(
                  p.leftColor,
                  p.rightColor,
                  p.colorDominant,
                  "yellow",
                )}
                % yellow
              </span>
              <Punnett prediction={p} />
            </div>
          )}
        </>
      ) : (
        <div class="two-fields">
          <SelectField
            label="Offspring shape"
            id={`${e.id}-predict-shape`}
            value={p.shape}
            onChange={(v) => set("shape", v)}
            options={shapeOptions}
            disabled={locked}
          />
          <SelectField
            label="Offspring color"
            id={`${e.id}-predict-color`}
            value={p.color}
            onChange={(v) => set("color", v)}
            options={colorOptions}
            disabled={locked}
          />
        </div>
      )}
    </section>
  );
  const summary =
    isModel && modelReady(p)
      ? modelPercent(p.leftShape, p.rightShape, p.shapeDominant, "round") +
        "% round · " +
        modelPercent(p.leftColor, p.rightColor, p.colorDominant, "yellow") +
        "% yellow"
      : p.shape + " · " + p.color;
  return locked ? (
    <details class="recorded-prediction">
      <summary>Your recorded prediction: {summary}</summary>
      {content}
    </details>
  ) : (
    content
  );
}
function Punnett({ prediction: p }: { prediction: Prediction }) {
  const [open, setOpen] = useState(false),
    [trait, setTrait] = useState<"shape" | "color">("shape");
  const chars = (v: string) => compactAlleles(v).split("");
  const left = chars(trait === "shape" ? p.leftShape : p.leftColor),
    right = chars(trait === "shape" ? p.rightShape : p.rightColor);
  return (
    <>
      <button class="text-button" onClick={() => setOpen(true)}>
        See how my prediction works
      </button>
      {open && (
        <Modal title="One copy from each parent" close={() => setOpen(false)}>
          <p>
            This square organizes the possible contributions in{" "}
            <strong>your hypothesis</strong>. It does not reveal the plants’
            actual genes.
          </p>
          <div class="segmented">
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
          <table class="punnett">
            <caption>
              Outside: possible contributions. Inside: possible offspring pairs.
            </caption>
            <thead>
              <tr>
                <th scope="col">Parent contributions</th>
                {right.map((c) => (
                  <th scope="col">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {left.map((c) => (
                <tr>
                  <th scope="row">{c}</th>
                  {right.map((d) => (
                    <td>{[c, d].sort().join("")}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            Each box is an equally likely pairing here, not one guaranteed pea.
            This arrangement is called a <strong>Punnett square</strong>.
          </p>
        </Modal>
      )}
    </>
  );
}
export function Results({ experiment: e }: { experiment: Experiment }) {
  const [pair, setPair] = useState<"color" | "height">("color");
  const c = aggregateCounts(e.offspring);
  if (!c.total) return null;
  const rows = Object.entries(
    e.linked && pair === "height" ? c.shapeHeight : c.shapeColor,
  );
  const first = aggregateCounts(e.offspring.slice(0, 10)),
    early =
      e.linked && pair === "height" ? first.shapeHeight : first.shapeColor;
  const compare = c.total >= 100;
  return (
    <section class="results" data-testid="results" tabIndex={-1}>
      <div class="section-heading">
        <h3>{c.total.toLocaleString()} offspring</h3>
        <Help topic="sampling" label="Why not exact ratios?" />
      </div>
      {e.linked && (
        <>
          <p class="muted">
            Offspring have been grown to maturity so height can be observed.
          </p>
          <div
            class="segmented"
            role="group"
            aria-label="Compare pairs of traits"
          >
            <button
              aria-pressed={pair === "color"}
              onClick={() => setPair("color")}
            >
              Shape + color
            </button>
            <button
              aria-pressed={pair === "height"}
              onClick={() => setPair("height")}
            >
              Shape + height
            </button>
          </div>
        </>
      )}
      {!e.linked && c.total === 10 && (
        <p class="sample-message">
          Your first ten are recorded. Collect 90 more to see how the
          percentages change.
        </p>
      )}
      {compare && (
        <p class="sample-message">
          Compare your <strong>first 10</strong> with{" "}
          <strong>all {c.total}</strong>. The larger sample includes those first
          ten.
        </p>
      )}
      <table data-testid="offspring-counts">
        <caption class="sr-only">
          Observed offspring counts and percentages
          {compare ? " compared with the first ten" : ""}
        </caption>
        <thead>
          <tr>
            <th scope="col">Appearance</th>
            {compare && <th scope="col">First 10</th>}
            <th scope="col">Count{compare ? " / " + c.total : ""}</th>
            <th scope="col">Percent{compare ? " now" : ""}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, n]) => (
            <tr>
              <th scope="row">
                {label.replace("-", " + ")}
                <div class="bar-track" aria-hidden="true">
                  <span style={{ width: (n / c.total) * 100 + "%" }} />
                </div>
              </th>
              {compare && (
                <td class="early-sample">
                  {(early as Record<string, number>)[label]}/10
                  <small>
                    {((early as Record<string, number>)[label] * 10).toFixed(0)}
                    %
                  </small>
                </td>
              )}
              <td>{n}</td>
              <td>{((n / c.total) * 100).toFixed(1)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div class="marginals">
        <span>
          Round {c.shape.round} · wrinkled {c.shape.wrinkled}
        </span>
        <span>
          Yellow {c.color.yellow} · green {c.color.green}
        </span>
      </div>
    </section>
  );
}
export function ExperimentPanel({
  experiment: e,
  onChange,
  onHarvest,
  onSave,
  session: s,
  free = false,
  onLineageSeen,
}: {
  experiment: Experiment;
  onChange: (e: Experiment) => void;
  onHarvest: (n: number) => void;
  onSave: (seed: Seed) => void;
  session: Session;
  free?: boolean;
  onLineageSeen?: () => void;
}) {
  const [tray, setTray] = useState(false),
    [page, setPage] = useState(0);
  const scene = useRef<HTMLDivElement>(null),
    previousPhase = useRef(e.phase),
    previousTotal = useRef(e.offspring.length);
  function seeCounts() {
    const results = scene.current?.querySelector<HTMLElement>(
      '[data-testid="results"]',
    );
    results?.scrollIntoView({
      block: "start",
      behavior: s.reduceMotion ? "instant" : "smooth",
    });
    results?.focus({ preventScroll: true });
  }
  useEffect(() => {
    if (e.offspring.length > previousTotal.current) {
      scene.current
        ?.querySelector('[data-testid="harvest-display"]')
        ?.scrollIntoView({
          block: "center",
          behavior: s.reduceMotion ? "instant" : "smooth",
        });
      scene.current
        ?.querySelector<HTMLButtonElement>('[data-testid="see-counts"]')
        ?.focus({ preventScroll: true });
    }
    previousTotal.current = e.offspring.length;
  }, [e.offspring.length, s.reduceMotion]);
  useEffect(() => {
    if (
      previousPhase.current !== e.phase &&
      ["planted", "grown", "fertilized"].includes(e.phase)
    ) {
      scene.current?.querySelector(".garden-scene")?.scrollIntoView({
        block: "start",
        behavior: s.reduceMotion ? "instant" : "smooth",
      });
      (
        scene.current?.querySelector(
          ".experiment-actions .button",
        ) as HTMLButtonElement | null
      )?.focus({ preventScroll: true });
    }
    previousPhase.current = e.phase;
  }, [e.phase, s.reduceMotion]);
  const self = e.id.startsWith("self"),
    honors = e.linked;
  const ready = honors || ordinaryPredictionReady(e);
  const phase = (value: Experiment["phase"]) =>
    onChange({
      ...e,
      phase: value,
      firstPrediction: e.firstPrediction ?? { ...e.prediction },
    });
  const candidates = e.offspring.slice(page * 12, page * 12 + 12);
  return (
    <div
      ref={scene}
      class="experiment"
      data-testid="experiment"
      data-experiment={e.id}
    >
      <div class="experiment-heading">
        <span class="eyebrow">{e.title}</span>
        <Help topic="pedigree" label="Follow the seed" />
      </div>
      {(e.id === "cross-2" || e.id === "cross-3") && (
        <CrossOrigin experiment={e} session={s} onSeen={onLineageSeen} />
      )}
      <Garden experiment={e} onSeeCounts={seeCounts} />
      {e.id !== "cross-2" && e.id !== "cross-3" && (
        <div class="parentage-action">
          <Lineage experiment={e} session={s} />
        </div>
      )}
      {!honors && <PredictionEditor experiment={e} onChange={onChange} />}
      {honors && e.phase === "choose" && (
        <TextAnswer
          id={`${e.id}-prediction`}
          label="What pattern do you predict in the combinations?"
          value={e.prediction.reason}
          onChange={(reason) =>
            onChange({ ...e, prediction: { ...e.prediction, reason } })
          }
        />
      )}
      <div class="experiment-actions">
        {e.phase === "choose" && (
          <>
            <button
              class="button primary"
              data-testid="plant-seeds"
              disabled={!ready || (honors && !e.prediction.reason.trim())}
              onClick={() => phase("planted")}
            >
              {e.parents[0].id === e.parents[1].id
                ? "Plant this seed"
                : "Plant these seeds"}
            </button>
            {!ready && (
              <span class="gate-hint">
                {e.id === "cross-2" || e.id === "cross-3"
                  ? "Choose the dominant versions, then type your allele hypotheses for both parents."
                  : "Make both predictions first. An uncertain prediction is welcome."}
              </span>
            )}
            {honors && !e.prediction.reason.trim() && (
              <span class="gate-hint">
                Record a prediction before you plant.
              </span>
            )}
          </>
        )}
        {e.phase === "planted" && (
          <button
            class="button primary"
            data-testid="grow-plants"
            onClick={() => phase("grown")}
          >
            Grow to flowering plants
          </button>
        )}
        {e.phase === "grown" && (
          <button
            class="button primary"
            data-testid="fertilize"
            onClick={() => phase("fertilized")}
          >
            {e.parents[0].id === e.parents[1].id
              ? "Self-pollinate the flowers"
              : "Cross-pollinate a flower"}
          </button>
        )}
        {["fertilized", "harvested"].includes(e.phase) && (
          <>
            {(honors ||
              e.offspring.length === 0 ||
              e.offspring.length >= 100) && (
              <button
                class={"button " + (e.offspring.length === 0 ? "primary" : "")}
                data-testid="harvest-10"
                onClick={() => onHarvest(10)}
              >
                {e.offspring.length
                  ? "Collect 10 more"
                  : "Collect the first 10"}
              </button>
            )}
            {(honors || e.offspring.length >= 10) && (
              <button
                class="button primary"
                data-testid="harvest-batch"
                onClick={() =>
                  onHarvest(
                    honors
                      ? 500
                      : e.offspring.length < 100
                        ? 100 - e.offspring.length
                        : 100,
                  )
                }
              >
                {honors
                  ? "Collect and grow 500"
                  : e.offspring.length < 100
                    ? "Collect " +
                      (100 - e.offspring.length) +
                      " more · reach 100"
                    : "Collect 100 more"}
              </button>
            )}
            {!honors && e.offspring.length === 10 && (
              <span class="gate-hint">
                Keep this first sample. Next, grow the total to 100 and compare
                percentages.
              </span>
            )}
            {!honors && e.offspring.length >= 100 && (
              <span class="gate-hint">
                Required sample collected. Compare the first 10 with all{" "}
                {e.offspring.length} below.
              </span>
            )}
            <button class="text-button" onClick={() => phase("fertilized")}>
              Replay fertilization
            </button>
          </>
        )}
      </div>
      {!!e.offspring.length && (
        <>
          <Results experiment={e} />
          <div class="section-heading">
            <p class="small muted">
              {e.id === "cross-1"
                ? "One yellow and one green offspring are saved automatically when available."
                : "You can save individual offspring for later crosses."}
            </p>
            <button
              class="button small"
              onClick={() => setTray(!tray)}
              aria-expanded={tray}
            >
              {tray ? "Close seed tray" : "Open seed tray"}
            </button>
          </div>
          {tray && (
            <section
              aria-label="Individual offspring seed tray"
              class="seed-tray"
            >
              <p>
                Each is a real offspring from this experiment. Matching
                appearances may hide different genes.
              </p>
              <div class="seed-grid">
                {candidates.map((seed, i) => {
                  const saved = s.savedSeeds.some((p) => p.id === seed.id);
                  return (
                    <button
                      class="seed-choice"
                      data-testid={`save-seed-${i}`}
                      onClick={() => onSave(seed)}
                      disabled={saved}
                    >
                      <Pea seed={seed} />
                      <span>
                        {phenotype(seed).shape} {phenotype(seed).color}
                      </span>
                      <small>{saved ? "Saved" : "Save this seed"}</small>
                    </button>
                  );
                })}
              </div>
              <div class="pager">
                <button
                  class="button small"
                  disabled={page === 0}
                  onClick={() => setPage(page - 1)}
                >
                  Previous seeds
                </button>
                <span>
                  Tray {page + 1} of {Math.ceil(e.offspring.length / 12)}
                </span>
                <button
                  class="button small"
                  disabled={(page + 1) * 12 >= e.offspring.length}
                  onClick={() => setPage(page + 1)}
                >
                  Next seeds
                </button>
              </div>
            </section>
          )}
        </>
      )}
      {free && (
        <p class="small muted">
          There is no required generation limit. Saved offspring can become
          parents in another cross.
        </p>
      )}
    </div>
  );
}
