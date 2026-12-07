import { SavedSeedPicker } from "./SavedSeedPicker";
import { availableSeeds, originGroupForCross } from "./seedOrigins";
import { nextGardenAction } from "./gardenActions";
import { useEffect, useRef, useState } from "preact/hooks";
import type { ComponentChildren } from "preact";
import { aggregateCounts, colorHeightCounts, phenotype, type Seed } from "./genetics";
import { Garden, Pea } from "./Garden";
import { Lineage, CrossOrigin } from "./Lineage";
import {
  AlleleModel,
  ModelNextAction,
  HypothesisInAction,
} from "./AlleleModel";
import {
  collectionRemaining,
  EXPLORATION_SAMPLE_LIMIT,
  isGuidedExperiment,
  predictionTraitText,
  upgradePrediction,
  type AlleleIssue,
  type AlleleField,
  modelReady,
  modelConsistent,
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
const notationExamples = (
  <>
    <p>
      Our pea crosses use a simple letter key. Scientists use other systems,
      too. The important idea is to distinguish a gene from its different
      versions.
    </p>
    <ul>
      <li>
        <strong>Longer gene names:</strong>{" "}
        <a
          href="https://www.ncbi.nlm.nih.gov/gene?cmd=Retrieve&amp;list_uids=672"
          target="_blank"
          rel="noopener noreferrer"
        >
          BRCA1
        </a>{" "}
        names one human gene. Five characters do not mean five alleles. Human
        gene symbols use capitals by convention; that does not make them
        dominant.
      </li>
      <li>
        <strong>Wild type:</strong>{" "}
        <a
          href="https://doi.org/10.1177/00236772231175727"
          target="_blank"
          rel="noopener noreferrer"
        >
          wt
        </a>{" "}
        can label the wild-type version used for comparison. Some systems use{" "}
        <a
          href="https://www.informatics.jax.org/nomen/gene.shtml"
          target="_blank"
          rel="noopener noreferrer"
        >
          +
        </a>
        . Wild type does not automatically mean dominant.
      </li>
      <li>
        <strong>Blood types:</strong> A, B and O can label versions of the same{" "}
        <a
          href="https://www.ncbi.nlm.nih.gov/sites/books/NBK2267/"
          target="_blank"
          rel="noopener noreferrer"
        >
          ABO gene
        </a>
        . You may also see I<sup>A</sup>, I<sup>B</sup> and i. A and B are
        codominant, so our uppercase/lowercase pea rule does not describe every
        inheritance pattern.
      </li>
    </ul>
    <p>
      For this activity, use your chosen letter family for each gene. These
      extra systems are optional; you do not need them to continue.
    </p>
    <p class="small muted">
      Gene-symbol convention:{" "}
      <a
        href="https://www.genenames.org/about/guidelines/"
        target="_blank"
        rel="noopener noreferrer"
      >
        HGNC naming guide
      </a>
      .
    </p>
  </>
);
const dominanceExamples = (
  <>
    <p>
      No. Each trait in this pea simulation uses{" "}
      <strong>complete dominance</strong>: with two different alleles, one
      determines the appearance. The other allele is still present and can be
      passed on.
    </p>
    <p>Other patterns include:</p>
    <ul>
      <li>
        <strong>Incomplete dominance:</strong> two different alleles produce an
        intermediate appearance, such as pink snapdragon flowers. The alleles
        themselves do not blend away.
      </li>
      <li>
        <strong>Codominance:</strong> both alleles contribute visibly. For
        example, type AB blood has both A and B markers.
      </li>
      <li>
        <strong>Many genes:</strong> some traits depend on several genes, often
        along with the environment. A single uppercase/lowercase pair cannot
        describe the whole trait.
      </li>
    </ul>
    <p>
      Sometimes a genotype’s expected trait appears in only some
      individuals—called{" "}
      <a
        href="https://medlineplus.gov/genetics/understanding/inheritance/penetranceexpressivity/"
        target="_blank"
        rel="noopener noreferrer"
      >
        incomplete penetrance
      </a>
      . Our simulated traits always follow their genotype rules. This term is
      optional curiosity; you do not need to remember it for Biology or Honors.
    </p>
    <p>
      Here, test which appearance follows complete dominance. These other
      patterns are optional background.
    </p>
    <p class="small muted">
      Explore{" "}
      <a
        href="https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits"
        target="_blank"
        rel="noopener noreferrer"
      >
        other inheritance patterns
      </a>{" "}
      and{" "}
      <a
        href="https://openstax.org/books/biology-2e/pages/12-3-laws-of-inheritance"
        target="_blank"
        rel="noopener noreferrer"
      >
        interactions between genes
      </a>
      .
    </p>
  </>
);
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
        <details>
          <summary>Are all traits dominant or recessive like this?</summary>
          {dominanceExamples}
        </details>
      </>
    ),
  },
  dominanceBeyond: {
    title: "Are all traits dominant or recessive like this?",
    body: dominanceExamples,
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
          In this pea model, use the same letter family for both versions of one
          gene. Uppercase means the version you think is dominant; lowercase
          means the version you think is recessive.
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
        <details>
          <summary>Do scientists always write alleles this way?</summary>
          {notationExamples}
        </details>
      </>
    ),
  },
  notationBeyond: {
    title: "More ways to write alleles",
    body: notationExamples,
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
          The garden begins with shape and color. Honors adds height and asks
          you to investigate how traits are inherited together. This is a
          deliberately configured teaching model, not a reconstruction of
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
  error,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  id: string;
  placeholder?: string;
  error?: string;
}) {
  return (
    <label class="field" for={id}>
      <span>{label}</span>
      <textarea
        id={id}
        data-testid={id}
        rows={3}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-feedback` : undefined}
        value={value}
        onInput={(ev) => onChange(ev.currentTarget.value)}
        placeholder={
          placeholder ??
          "Explain what you think. A specific uncertainty is useful, too."
        }
      />
      {error && <span class="field-feedback" id={`${id}-feedback`} role="status">{error}</span>}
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
  placeholder = "Choose a prediction",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  id: string;
  options: [string, string][];
  disabled?: boolean;
  placeholder?: string;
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
        <option value="">{placeholder}</option>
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
            First choose which version of each trait you think is dominant.
            Then use those letters to propose allele pairs for each parent pea.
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
          {p.shapeDominant && p.colorDominant && (
            <AlleleModel
              experiment={e}
              prediction={p}
              onSet={set}
              onInvalid={record}
              locked={locked}
              notationHelp={
                <Help
                  topic="notationBeyond"
                  label="More ways to write alleles"
                />
              }
              dominanceHelp={
                <Help
                  topic="dominanceBeyond"
                  label="Are all traits dominant or recessive like this?"
                />
              }
            />
          )}
          {modelConsistent({ ...e, prediction: p }) && !locked && (
            <p class="model-ready-note">
              All four allele pairs are entered. Plant to test your prediction.
            </p>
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
  const summary = `${predictionTraitText(p, "shape")} · ${predictionTraitText(p, "color")}`;
  return locked ? (
    <details class="recorded-prediction">
      <summary>Your recorded prediction: {summary}</summary>
      {content}
    </details>
  ) : (
    content
  );
}
function TraitResults({
  experiment: e,
  trait,
}: {
  experiment: Experiment;
  trait: "shape" | "color";
}) {
  const all = aggregateCounts(e.offspring),
    early = aggregateCounts(e.offspring.slice(0, 10)),
    p = upgradePrediction(e.firstPrediction ?? e.prediction);
  const predictionText = predictionTraitText(p, trait);
  const firstLabel = trait === "shape" ? "round" : "yellow",
    secondLabel = trait === "shape" ? "wrinkled" : "green";
  const totals = all[trait] as Record<string, number>,
    initial = early[trait] as Record<string, number>;
  const compare = all.total >= 100;
  return (
    <section
      class="trait-result"
      aria-label={
        trait === "shape"
          ? "Shape prediction and results"
          : "Color prediction and results"
      }
    >
      <h4>{trait === "shape" ? "Shape" : "Color"}</h4>
      <p class="trait-prediction">
        Your prediction: <strong>{predictionText}</strong>
      </p>
      <table data-testid={trait + "-counts"}>
        <caption class="sr-only">
          Observed {trait}, compared with your prediction
          {compare ? " and first ten" : ""}
        </caption>
        <thead>
          <tr>
            <th scope="col">Appearance</th>
            {compare && <th scope="col">First 10</th>}
            <th scope="col">{compare ? "All " + all.total : "Observed"}</th>
          </tr>
        </thead>
        <tbody>
          {[firstLabel, secondLabel].map((label) => (
            <tr>
              <th scope="row">{label}</th>
              {compare && (
                <td class="early-sample">
                  <strong>{(initial[label] * 10).toFixed(0)}%</strong>
                  <small>{initial[label]}/10</small>
                </td>
              )}
              <td>
                <strong>
                  {((totals[label] / all.total) * 100).toFixed(1)}%
                </strong>
                <small>
                  {totals[label]}/{all.total}
                </small>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p class="trait-scope">
        {trait === "shape"
          ? "Includes peas of both colors."
          : "Includes peas of both shapes."}
      </p>
    </section>
  );
}
export function Results({ experiment: e }: { experiment: Experiment }) {
  const [pair, setPair] = useState<"color" | "height" | "color-height">("color");
  const c = aggregateCounts(e.offspring);
  if (!c.total) return null;
  const rows = Object.entries(
    e.linked && pair === "color-height" ? colorHeightCounts(c)
      : e.linked && pair === "height" ? c.shapeHeight : c.shapeColor,
  );
  const first = aggregateCounts(e.offspring.slice(0, 10)),
    early =
      e.linked && pair === "color-height" ? colorHeightCounts(first)
        : e.linked && pair === "height" ? first.shapeHeight : first.shapeColor;
  const compare = c.total >= 100;
  const combinationTable = (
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
                  {((early as Record<string, number>)[label] * 10).toFixed(0)}%
                </small>
              </td>
            )}
            <td>{n}</td>
            <td>{((n / c.total) * 100).toFixed(1)}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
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
            <button
              aria-pressed={pair === "color-height"}
              onClick={() => setPair("color-height")}
            >
              Color + height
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
      {e.linked ? (
        combinationTable
      ) : (
        <>
          <div class="trait-results-grid" data-testid="trait-results">
            <TraitResults experiment={e} trait="shape" />
            <TraitResults experiment={e} trait="color" />
          </div>
          <details
            class="combination-results"
            data-testid="combination-results"
          >
            <summary>See shape + color combinations</summary>
            <p class="small muted">
              Each pea has both traits. These rows split each shape by color;
              their percentages refer to combinations.
            </p>
            {combinationTable}
          </details>
        </>
      )}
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
  onReview,
  predictionChoices,
  allowSeedSaving = true,
  collectionNotice,
}: {
  experiment: Experiment;
  onChange: (e: Experiment) => void;
  onHarvest: (n: number) => void;
  onSave: (seed: Seed) => void;
  session: Session;
  free?: boolean;
  onLineageSeen?: () => void;
  onReview?: () => void;
  predictionChoices?: [string, string][];
  allowSeedSaving?: boolean;
  collectionNotice?: ComponentChildren;
}) {
  const [tray, setTray] = useState(false),
    [page, setPage] = useState(0),
    [replay, setReplay] = useState(0),
    [podPage, setPodPage] = useState(0);
  const scene = useRef<HTMLDivElement>(null),
    previousPhase = useRef(e.phase),
    previousTotal = useRef(e.offspring.length);
  useEffect(() => setPodPage(0), [e.id]);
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
        ?.querySelector('[data-testid="garden-scene"]')
        ?.scrollIntoView({
          block: "start",
          behavior: s.reduceMotion ? "instant" : "smooth",
        });
      const nextControl = scene.current?.querySelector<HTMLButtonElement>('[data-testid="find-next-step"]')
        ?? scene.current?.querySelector<HTMLButtonElement>('.experiment-actions button:not(:disabled)');
      nextControl?.focus({ preventScroll: true });
    }
    if (e.offspring.length !== previousTotal.current) setPodPage(0);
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
    honors = e.linked,
    collected = e.offspring.length > 0,
    hasModel = e.id === "cross-2" || e.id === "cross-3";
  const ready = honors || ordinaryPredictionReady(e);
  const phase = (value: Experiment["phase"]) =>
    onChange({
      ...e,
      phase: value,
      firstPrediction: e.firstPrediction ?? { ...e.prediction },
    });
  const remaining = collectionRemaining(e);
  const guidedSampleReady = isGuidedExperiment(e) && e.offspring.length >= 100;
  function findNextStep() {
    const target = hasModel
      ? scene.current?.querySelector<HTMLElement>('[data-testid="next-checkpoint"]')
      : scene.current?.closest('main')?.querySelector<HTMLElement>('[data-testid="next-starter"], .reflection');
    if (!target) return;
    if (target.tagName !== 'BUTTON') target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "center", behavior: s.reduceMotion ? "instant" : "smooth" });
  }
  const gardenAction = nextGardenAction(e);
  const runGardenAction = () => {
    if (gardenAction.disabled) return;
    if (gardenAction.phase) phase(gardenAction.phase);
    else if (gardenAction.count) onHarvest(gardenAction.count);
  };
  function backToGarden() {
    scene.current?.querySelector('.garden-scene')?.scrollIntoView({ block: 'start', behavior: s.reduceMotion ? 'instant' : 'smooth' });
    scene.current?.querySelector<HTMLButtonElement>('.experiment-actions button:not(:disabled)')?.focus({ preventScroll: true });
  }
  const gardenControls = (
      <div class="experiment-actions">
        {e.phase === "choose" && (
          <>
            <button
              class="button primary"
              data-testid="plant-seeds"
              disabled={gardenAction.disabled}
              onClick={runGardenAction}
            >
              {e.parents[0].id === e.parents[1].id
                ? "Plant this seed"
                : "Plant these seeds"}
            </button>
            {!ready &&
              (e.id === "cross-2" || e.id === "cross-3" ? (
                <ModelNextAction experiment={e} />
              ) : (
                <span class="gate-hint">
                  Make both predictions first. An uncertain prediction is
                  welcome.
                </span>
              ))}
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
            onClick={runGardenAction}
          >
            Grow to flowering plants
          </button>
        )}
        {e.phase === "grown" && (
          <button
            class="button primary"
            data-testid="fertilize"
            onClick={runGardenAction}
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
                disabled={remaining === 0}
                onClick={() => onHarvest(Math.min(10, remaining))}
              >
                {e.offspring.length
                  ? `Collect ${remaining > 0 ? Math.min(10, remaining) : 10} more`
                  : "Collect the first 10"}
              </button>
            )}
            {(honors || e.offspring.length >= 10) && (
              <button
                class={"button " + (guidedSampleReady ? "" : "primary")}
                data-testid="harvest-batch"
                disabled={remaining === 0}
                onClick={() =>
                  onHarvest(
                    Math.min(remaining, honors
                      ? 500
                      : e.offspring.length < 100
                        ? 100 - e.offspring.length
                        : 100),
                  )
                }
              >
                {remaining === 0 ? "Collection complete" : honors
                  ? `Collect and grow ${Math.min(500, remaining)}`
                  : e.offspring.length < 100
                    ? "Collect " +
                      (100 - e.offspring.length) +
                      " more · reach 100"
                    : `Collect ${Math.min(100, remaining)} more`}
              </button>
            )}
            {!honors && e.offspring.length === 10 && (
              <span class="gate-hint">
                Keep this first sample. Next, grow the total to 100 and compare
                percentages.
              </span>
            )}
            {!isGuidedExperiment(e) && remaining === 0 && <div class="sample-ready-cue" role="status" data-testid="exploration-cap">
              <div><strong>Collection limit reached · {EXPLORATION_SAMPLE_LIMIT.toLocaleString()} peas per experiment.</strong>
                <p>You have a large sample to compare. {honors ? "A larger sample does not guarantee an exact match to the RF setting." : "Even a predicted 50/50 split may never land on exactly 50/50. Larger samples tend to get closer in percentage; each new pea can move the result either way."}</p>
                <p>Keep these results, save any seeds you want, and continue below. You can start another experiment.</p>
              </div>
            </div>}
            {!isGuidedExperiment(e) && !honors && e.offspring.length >= 1000 && remaining > 0 && <p class="gate-hint" data-testid="exploration-sample-hint">Exploring a 50/50 prediction? Bigger samples tend to get closer in percentage, but do not guarantee an exact split. You can keep exploring, up to {EXPLORATION_SAMPLE_LIMIT.toLocaleString()} peas in this experiment.</p>}
            {collectionNotice}
            {guidedSampleReady ? (
              <div class="sample-ready-cue" role="status" data-testid="sample-ready-cue">
                <div>
                  <strong>{remaining === 0 ? "That’s enough offspring to see the pattern." : "Required sample complete — ready for the next step."}</strong>
                  <p>Use your results to continue the investigation below.</p>
                </div>
                <button class="button primary next-ready" data-testid="find-next-step" onClick={findNextStep}>
                  Find next step ↓
                </button>
              </div>
            ) : !honors && e.offspring.length >= 100 && (
              <span class="gate-hint">Compare the first 10 with all {e.offspring.length} in the table.</span>
            )}
            <button class="text-button" onClick={() => {
              setReplay((n) => n + 1);
              phase("fertilized");
              scene.current?.querySelector(".garden-scene")?.scrollIntoView({
                block: "start", behavior: s.reduceMotion ? "instant" : "smooth",
              });
            }}>
              Replay fertilization
            </button>
          </>
        )}
      </div>
  );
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
      <div
        class={
          hasModel && e.phase !== "choose" && !collected
            ? "garden-and-prediction"
            : "garden-stage"
        }
      >
        <Garden experiment={e} onSeeCounts={seeCounts} replay={replay}
          action={gardenAction} onAction={runGardenAction} podPage={podPage} onPodPage={setPodPage} controls={gardenControls}>
          {collected && <Results experiment={e} />}
        </Garden>
        {hasModel && e.phase !== "choose" && !collected && (
          <HypothesisInAction experiment={e} />
        )}
      </div>
      {!collected && !hasModel && (
        <div class="parentage-action">
          <Lineage experiment={e} session={s} />
        </div>
      )}
      {!honors && !collected && (
        <PredictionEditor experiment={e} onChange={onChange} />
      )}
      {honors && e.phase === "choose" && (predictionChoices ? <SelectField
          id={`${e.id}-prediction`} label="What pattern do you predict in the combinations?"
          options={predictionChoices} value={e.prediction.reason}
          onChange={reason => onChange({ ...e, prediction: { ...e.prediction, reason } })} /> :
        <TextAnswer
          id={`${e.id}-prediction`}
          label="What pattern do you predict in the combinations?"
          value={e.prediction.reason}
          onChange={(reason) =>
            onChange({ ...e, prediction: { ...e.prediction, reason } })
          }
        />
      )}
      {e.phase === "choose" && ready && (
        <button class="text-button prediction-return" data-testid="back-to-garden" onClick={backToGarden}>
          Prediction ready · back to the garden ↑
        </button>
      )}

      {!!e.offspring.length && (
        <>
          {hasModel && (
            <details class="prediction-review" data-testid="prediction-review">
              <summary>Review your predicted letters in action</summary>
              <HypothesisInAction experiment={e} />
            </details>
          )}
          {!honors && <PredictionEditor experiment={e} onChange={onChange} />}
          {!hasModel && (
            <div class="parentage-action">
              <Lineage experiment={e} session={s} />
            </div>
          )}
          {allowSeedSaving && <div class="section-heading">
            <p class="small muted">
              {e.id === "cross-1"
                ? "One yellow and one green offspring are saved automatically when available."
                : "All of these offspring remain in your seed collection. You can save favorites for later crosses now."}
            </p>
            <button
              class="button small"
              onClick={() => setTray(!tray)}
              aria-expanded={tray}
            >
              {tray ? "Close seed tray" : "Open seed tray"}
            </button>
          </div>}
          {allowSeedSaving && tray && (
            <section
              aria-label="Individual offspring seed tray"
              class="seed-tray"
            >
              <p>
                All {e.offspring.length} offspring from {e.title}, including
                earlier collections. “Saved” marks this individual pea; it does
                not identify matching genes.
              </p>
              <details class="saved-stock" data-testid="saved-stock">
                <summary>Saved seeds by origin · {availableSeeds(s).length} available</summary>
                <SavedSeedPicker session={s} readOnly initialOrigin={originGroupForCross(e.id)}/>
              </details>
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
                      <small>Seed {page * 12 + i + 1}</small>
                      <small>{saved ? e.id === "cross-1" && e.offspring.find(p => phenotype(p).color === phenotype(seed).color)?.id === seed.id
                        ? "Auto-saved for later crosses" : "This pea is saved" : "Save this seed"}</small>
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
      {onReview && (
        <div class="continue-row">
          <button
            class={"button primary" + (e.offspring.length >= 100 ? " next-ready" : "")}
            data-testid="next-checkpoint"
            disabled={e.offspring.length < 100}
            onClick={onReview}
          >
            {e.id === "cross-2"
              ? "Next: keep or change your letter choices"
              : "Next: explain the starting peas"}
          </button>
          <p class="gate-hint" role="status">
            {e.offspring.length < 100
              ? `Collect at least 100 offspring first (${e.offspring.length} collected).`
              : "Save any favorites above, or continue. All offspring stay available: you can save seeds at the next step or in Your investigation."}
          </p>
        </div>
      )}
    </div>
  );
}
