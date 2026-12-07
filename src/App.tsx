import { customOutcome, customReportChoice, matchingEarlierCross } from "./customInquiry";
import { RFExplorationPanel } from "./RFExplorationPanel";
import { requiredHonorsComplete } from "./rfExploration";
import { ChromosomeModel } from "./ChromosomeModel";
import type { ComponentChildren } from "preact";
import { HonorsDecision } from "./HonorsDecision";
import { HonorsFamily } from "./HonorsFamily";
import { honorsExplorationVisible, honorsReady } from "./honorsInquiry";
import { SavedSeedPicker } from "./SavedSeedPicker";
import { availableSeeds } from "./seedOrigins";
import {
  ModelReview,
  DebriefPanel,
  SamplingReflection,
} from "./EvidenceCheckpoints";
import {
  commitReview,
  cross2NextActions,
  reviewReady,
  debriefComplete,
  debriefModelChecked,
} from "./inquiry";
import { useEffect, useRef, useState } from "preact/hooks";
import {
  aggregateCounts,
  phenotype,
  type Seed,
} from "./genetics";
import { Pea } from "./Garden";
import { SeedCollection } from "./SeedCollection";
import {
  ExperimentPanel,
  Help,
  Modal,
  SelectField,
  TextAnswer,
} from "./Widgets";
import {
  STORAGE_KEY,
  coreComplete,
  coreSeeds,
  getExperiment,
  harvest,
  loadSession,
  makeExperiment,
  newSession,
  noteLabels,
  noteReady,
  reportText,
  type Experiment,
  type Session,
} from "./state";

const steps = [
  "Begin",
  "Starting seeds",
  "Cross 1",
  "Cross 2",
  "Cross 3",
  "Your investigation",
  "Report",
];
function routeDone(s: Session): boolean {
  return s.route === "regular" ? !!customReportChoice(s) : requiredHonorsComplete(s);
}
function download(text: string, name: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
export function App({ makeInitialSession = newSession }: { makeInitialSession?: () => Session } = {}) {
  const [stored] = useState(() => loadSession());
  const [s, setS] = useState<Session>(() => stored ?? makeInitialSession());
  const [reportCustomId, setReportCustomId] = useState("");
  const [resume, setResume] = useState(!!stored),
    [reset, setReset] = useState(false),
    [history, setHistory] = useState(false);
  const [saveStatus, setSaveStatus] = useState("Saved on this device"),
    [selfTab, setSelfTab] = useState("self-yellow");
  const [openGarden, setOpenGarden] = useState(false);
  const showHonors = honorsExplorationVisible(s);
  const setShowHonors = (open: boolean) =>
    setS(prev => ({ ...prev, honorsExplorationOpen: open }));
  const heading = useRef<HTMLHeadingElement>(null);
  const checkpoint = useRef<HTMLElement>(null);
  const completedExperiment = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
      setSaveStatus("Saved on this device");
    } catch {
      setSaveStatus(
        "Browser storage is full or unavailable. Download your report before leaving.",
      );
    }
  }, [s]);
  useEffect(() => {
    document.title = `${steps[s.step]} · Mendel’s garden`;
    heading.current?.focus();
  }, [s.step]);
  const setExp = (e: Experiment) =>
    setS((prev) => ({
      ...prev,
      experiments: { ...prev.experiments, [e.id]: e },
    }));
  const setNote = (key: string, value: string) =>
    setS((prev) => ({ ...prev, notes: { ...prev.notes, [key]: value } }));
  function go(step: number, recordCustomChoice = false) {
    setS((prev) => {
      if (step === 4 && prev.step === 3) prev = commitReview(prev);
      if (recordCustomChoice && step === 6 && prev.step === 5 && prev.route === "regular") {
        const choice = customReportChoice(prev, reportCustomId);
        if (choice) prev = { ...prev, customReportChoice: choice };
      }
      const firstNotes = { ...prev.firstNotes };
      for (const [k, v] of Object.entries(prev.notes))
        if (noteReady(v) && !firstNotes[k]) firstNotes[k] = v;
      return {
        ...prev,
        step,
        maxStep: Math.max(step, prev.maxStep),
        firstNotes,
        firstInitial: prev.firstInitial ?? { ...prev.initial },
      };
    });
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  const saveSeed = (seed: Seed) =>
    setS((prev) =>
      prev.savedSeeds.some((p) => p.id === seed.id)
        ? prev
        : { ...prev, savedSeeds: [...prev.savedSeeds, seed] },
    );
  function panel(id: string) {
    const e = getExperiment(s, id);
    return (
      <ExperimentPanel
        key={id}
        experiment={e}
        onChange={setExp}
        onHarvest={(n) =>
          setS((prev) => harvest(prev, getExperiment(prev, id), n))
        }
        onSave={saveSeed}
        onLineageSeen={() => setS((prev) => ({ ...prev, lineageSeen: true }))}
        session={s}
        onReview={
          id === "cross-2" || id === "cross-3" ? startCheckpoint : undefined
        }
      />
    );
  }
  function answer(key: string) {
    return (
      <TextAnswer
        id={`answer-${key}`}
        label={noteLabels[key]}
        value={s.notes[key] ?? ""}
        onChange={(v) => setNote(key, v)}
      />
    );
  }
  function next(
    step: number,
    ready: boolean,
    hint: ComponentChildren,
    label = "Continue",
  ) {
    return (
      <div class="continue-row">
        <button
          class={"button primary" + (ready ? " next-ready" : "")}
          data-testid="continue"
          disabled={!ready}
          onClick={() => go(step, step === 6)}
        >
          {label}
        </button>
        {!ready && (
          <div class="gate-hint" role="status">
            {hint}
          </div>
        )}
      </div>
    );
  }
  const crossId =
    s.step === 2 ? "cross-1" : s.step === 3 ? "cross-2" : "cross-3";
  const observed = getExperiment(s, crossId).offspring.length;
  const checkpointActive =
    [3, 4].includes(s.step) &&
    observed >= 100 &&
    (s.checkpointViews?.[crossId] ||
      (s.step === 3
        ? !!(
            s.modelReview ||
            s.notes.reviewChoice ||
            s.notes.reviewReason ||
            s.notes.cross2
          )
        : !!(s.debrief || s.notes.cross3)));
  function focusCheckpoint() {
    checkpoint.current?.focus({ preventScroll: true });
    checkpoint.current?.scrollIntoView({
      block: "start",
      behavior: s.reduceMotion ? "instant" : "smooth",
    });
  }
  function startCheckpoint() {
    if (completedExperiment.current) completedExperiment.current.open = false;
    setS((prev) => ({
      ...prev,
      checkpointViews: { ...prev.checkpointViews, [crossId]: true },
    }));
    if (checkpointActive) focusCheckpoint();
  }
  useEffect(() => {
    if (checkpointActive && !resume) focusCheckpoint();
  }, [checkpointActive, crossId, resume]);
  const startersReady = ["self-yellow", "self-green"].every(
    (id) => (s.experiments[id]?.offspring.length ?? 0) >= 100,
  );
  const bothColors =
    (s.experiments["cross-1"]?.offspring.some(
      (p) => phenotype(p).color === "yellow",
    ) ??
      false) &&
    (s.experiments["cross-1"]?.offspring.some(
      (p) => phenotype(p).color === "green",
    ) ??
      false);
  return (
    <div class={s.reduceMotion ? "app reduce-motion" : "app"}>
      <a class="skip-link" href="#main">
        Skip to the investigation
      </a>
      <header class="site-header">
        <a class="brand" href="#main" aria-label="Mendel’s garden">
          <img src="./pea.svg" alt="" />
          <span>
            Mendel’s garden<small>AN INHERITANCE INVESTIGATION</small>
          </span>
        </a>
        <div class="header-actions">
          <label class="motion">
            <input
              type="checkbox"
              checked={s.reduceMotion}
              onChange={(e) =>
                setS({ ...s, reduceMotion: e.currentTarget.checked })
              }
            />
            Reduce motion
          </label>
          <Help topic="model" label="About" />
        </div>
      </header>
      <div class="lesson-shell">
      <nav class="steps" aria-label="Investigation stages">
        {steps.map((label, i) => (
          <button
            aria-current={s.step === i ? "step" : undefined}
            disabled={i > s.maxStep}
            onClick={() => go(i)}
          >
            <span class="step-number">{i + 1}</span>
            <span>{label}</span>
          </button>
        ))}
      </nav>
      <main id="main" data-testid="lesson" data-step={s.step}>
        <div class="page-heading">
          <span class="eyebrow">
            {s.step === 0
              ? "An experiment in curiosity"
              : `${s.route === "honors" ? "Honors" : "Biology"} · ${steps[s.step]}`}
          </span>
          <h1 ref={heading} tabIndex={-1}>
            {
              [
                "What’s hidden in a pea?",
                "Start with what you can see.",
                "Two parents. A new generation.",
                "Put your explanation to a test.",
                "Change one parent. Look again.",
                s.route === "honors"
                  ? "Do some genes travel together?"
                  : "What will you grow next?",
                "The story your evidence tells.",
              ][s.step]
            }
          </h1>
        </div>
        {s.step === 0 && (
          <section class="intro-layout">
            <div class="intro-copy">
              <p class="lead">
                Yesterday, you chose which alleles a pigeon passed on. Today,
                you choose the parents. Chance chooses what they pass on.
              </p>
              <p>
                Two starting seeds. Each has two visible traits: shape and
                color. Your job is to work out the genetic information inside—by
                growing, crossing, and following the evidence.
              </p>
              <div class="intro-peas">
                {coreSeeds().map((p) => (
                  <div>
                    <Pea seed={p} size={94} />
                    <strong>
                      {phenotype(p).shape} {phenotype(p).color}
                    </strong>
                    <span>Genetic information hidden</span>
                  </div>
                ))}
              </div>
              <div class="help-row">
                <Help topic="allele" label="Remind me about alleles" />
                <Help topic="pedigree" label="How a seed becomes a parent" />
              </div>
              <p class="small muted">
                About one class period. Your work saves in this browser. At the
                end, copy your report into a document.
              </p>
            </div>
            <div class="entry-panel">
              <fieldset>
                <legend>Your path</legend>
                <label class="radio-choice">
                  <input
                    type="radio"
                    name="route"
                    value="regular"
                    checked={s.route === "regular"}
                    onChange={() => setS({ ...s, route: "regular" })}
                  />
                  <span>
                    Biology<small>Design your own cross</small>
                  </span>
                </label>
                <label class="radio-choice">
                  <input
                    type="radio"
                    name="route"
                    value="honors"
                    checked={s.route === "honors"}
                    onChange={() => setS({ ...s, route: "honors" })}
                  />
                  <span>
                    Honors<small>Investigate linkage and recombination</small>
                  </span>
                </label>
              </fieldset>
              <SelectField
                label="Which color do you think is dominant?"
                id="initial-color"
                value={s.initial.color}
                onChange={(color) =>
                  setS({ ...s, initial: { ...s.initial, color } })
                }
                options={[
                  ["yellow", "Yellow"],
                  ["green", "Green"],
                  ["uncertain", "I’m not sure yet"],
                ]}
              />
              <TextAnswer
                id="initial-reason"
                label="What makes you think so?"
                value={s.initial.reason}
                onChange={(reason) =>
                  setS({ ...s, initial: { ...s.initial, reason } })
                }
                placeholder="An initial idea is enough. You will get to revise it."
              />
              <p class="small">
                This is your starting idea, not a scored answer.
              </p>
              {next(
                1,
                !!s.initial.color && noteReady(s.initial.reason),
                "Choose an initial idea and give a reason.",
                "Enter the garden",
              )}
            </div>
          </section>
        )}
        {s.step === 1 && (
          <>
            <p class="lead narrow">
              Test the two starters in order. First the round yellow seed, then
              the wrinkled green seed. Each plant uses its own pollen to
              fertilize its flowers: <strong>self-pollination</strong>.
            </p>
            <div
              class="segmented self-tabs"
              role="group"
              aria-label="The two starter tests"
            >
              {["self-yellow", "self-green"].map((id, i) => (
                <button
                  disabled={
                    i === 1 &&
                    (s.experiments["self-yellow"]?.offspring.length ?? 0) < 100
                  }
                  aria-pressed={selfTab === id}
                  onClick={() => setSelfTab(id)}
                >
                  {i + 1}.{" "}
                  {id === "self-yellow"
                    ? "Round yellow starter"
                    : "Wrinkled green starter"}
                  <small>
                    {s.experiments[id]?.offspring.length ?? 0} / 100 offspring
                    {(s.experiments[id]?.offspring.length ?? 0) >= 100
                      ? " · tested"
                      : ""}
                  </small>
                </button>
              ))}
            </div>
            {panel(selfTab)}
            {!startersReady &&
              (s.experiments[selfTab]?.offspring.length ?? 0) >= 100 && (
                <section class="next-starter" data-testid="next-starter-prompt">
                  <Pea
                    seed={coreSeeds()[selfTab === "self-yellow" ? 1 : 0]}
                    size={76}
                  />
                  <div>
                    <span class="eyebrow">One more starter to investigate</span>
                    <h2>
                      Now test the{" "}
                      {selfTab === "self-yellow"
                        ? "wrinkled green"
                        : "round yellow"}{" "}
                      starter.
                    </h2>
                    <p>
                      You have tested one seed. Test the other before deciding
                      which is true breeding for both traits.
                    </p>
                    <button
                      class="button primary next-ready"
                      data-testid="next-starter"
                      onClick={() => {
                        setSelfTab(
                          selfTab === "self-yellow"
                            ? "self-green"
                            : "self-yellow",
                        );
                        window.scrollTo({
                          top: 0,
                          behavior: s.reduceMotion ? "instant" : "smooth",
                        });
                        heading.current?.focus({ preventScroll: true });
                      }}
                    >
                      Test the{" "}
                      {selfTab === "self-yellow"
                        ? "wrinkled green"
                        : "round yellow"}{" "}
                      starter
                    </button>
                  </div>
                </section>
              )}
            {startersReady && (
              <section class="reflection">
                <div class="section-heading">
                  <h2>Compare both starters.</h2>
                  <Help topic="truebreeding" label="True breeding" />
                </div>
                <div class="starter-comparison">
                  {["self-yellow", "self-green"].map((id, i) => {
                    const e = s.experiments[id],
                      c = aggregateCounts(e.offspring);
                    return (
                      <article>
                        <Pea seed={coreSeeds()[i]} size={54} />
                        <h3>
                          {i
                            ? "Wrinkled green starter"
                            : "Round yellow starter"}
                        </h3>
                        <p>
                          {c.total} offspring · {c.shape.round} round /{" "}
                          {c.shape.wrinkled} wrinkled
                          <br />
                          {c.color.yellow} yellow / {c.color.green} green
                        </p>
                        <button
                          class="text-button"
                          onClick={() => {
                            setSelfTab(id);
                            window.scrollTo({
                              top: 0,
                              behavior: s.reduceMotion ? "instant" : "smooth",
                            });
                          }}
                        >
                          Review this starter’s data
                        </button>
                      </article>
                    );
                  })}
                </div>
                {answer("truebreeding")}
                <p class="small muted">
                  Use the results from both starters to support your first
                  explanation.
                </p>
                {next(
                  2,
                  noteReady(s.notes.truebreeding),
                  "Compare both starters and explain what you noticed.",
                  "Cross the two starters",
                )}
              </section>
            )}
          </>
        )}
        {[2, 3, 4].includes(s.step) && (
          <>
            {!checkpointActive && (
              <p class="lead narrow">
                {s.step === 2
                  ? "Now cross the original round yellow seed with the original wrinkled green seed. Predict the two traits separately."
                  : s.step === 3
                    ? "Take a yellow offspring from Cross 1 and cross it with the original wrinkled green starter. Which allele pairs could explain what you have seen?"
                    : "This time, take a green offspring from Cross 1 and cross it with the same original wrinkled green starter. Your letter choices carry forward. Now propose allele pairs for each of these two parent peas."}
              </p>
            )}
            {s.step === 3 && !checkpointActive && (
              <aside class="checkpoint">
                <strong>Matching copies does not settle dominance.</strong>
                <p>
                  True breeding suggests two copies of the same allele. They
                  could both be uppercase or both lowercase. Your model also
                  needs to account for the offspring you observed in the starter
                  tests and Cross 1.
                </p>
                <Help topic="dominance" label="Dominance help" />
              </aside>
            )}
            {checkpointActive ? (
              <details
                class="completed-experiment"
                ref={completedExperiment}
                data-testid="completed-experiment"
              >
                <summary>
                  {getExperiment(s, crossId).title} complete · {observed}{" "}
                  offspring · reopen garden and full results
                </summary>
                {panel(crossId)}
              </details>
            ) : (
              panel(crossId)
            )}
            {observed >= 100 && (s.step === 2 || checkpointActive) && (
              <section
                class="reflection checkpoint-stage"
                ref={checkpoint}
                tabIndex={-1}
                data-testid="checkpoint-stage"
              >
                {checkpointActive && (
                  <SeedCollection
                    session={s}
                    onSave={saveSeed}
                    expanded={false}
                    experimentId={crossId}
                  />
                )}
                {s.step === 2 && <h2>Compare before you explain.</h2>}
                {s.step === 2 && answer("cross1")}
                {s.step === 3 && (
                  <>
                    <ModelReview session={s} setSession={setS} />
                    <SamplingReflection
                      session={s}
                      onChange={(value) => setNote("sampleSize", value)}
                    />
                  </>
                )}
                {s.step === 4 && <DebriefPanel session={s} setSession={setS} />}
                {next(
                  s.step + 1,
                  observed >= 100 &&
                    (s.step === 2
                      ? noteReady(s.notes.cross1) && bothColors
                      : s.step === 3
                        ? reviewReady(s) && noteReady(s.notes.sampleSize)
                        : debriefComplete(s)),
                  s.step === 2 && !bothColors
                    ? "Collect until you have observed both colors so each can be used in the next crosses."
                    : s.step === 3
                      ? <>
                          <strong>To continue:</strong>
                          <ul class="remaining-actions">
                            {cross2NextActions(s).map(({target, message}) => <li key={target}>
                              <button class="text-button" onClick={() => {
                                const field = document.getElementById(target);
                                field?.focus({ preventScroll: true });
                                field?.scrollIntoView({ block: "center", behavior: s.reduceMotion ? "instant" : "smooth" });
                              }}>{message}</button>
                            </li>)}
                          </ul>
                        </>
                      : s.step === 4
                        ? debriefModelChecked(s)
                          ? "Complete the contribution checks, then select Finish debrief."
                          : "Enter the original starters’ allele pairs and check them against your evidence."
                        : "Explain how the result compares with your prediction.",
                  s.step === 4 ? "Choose your investigation" : "Continue",
                )}
              </section>
            )}
          </>
        )}
        {s.step >= 5 && !debriefComplete(s) && (
          <DebriefPanel session={s} setSession={setS} />
        )}
        {s.step === 5 && debriefComplete(s) && (
          <>
            {s.route === "honors" ? (
              <Honors
                session={s}
                setSession={setS}
                setNote={setNote}
                setExp={setExp}
                saveSeed={saveSeed}
              />
            ) : (
              <CustomGarden session={s} setSession={setS} required onActiveCross={setReportCustomId} />
            )}
            <section class="reflection">
              <h2>Ready to make your case?</h2>
              <p>
                Your report brings your experiments and explanations together.
              </p>
              {s.route === "regular" && customReportChoice(s, reportCustomId)?.outcome === "repeat" && (
                <aside class="custom-completion-warning" role="status" data-testid="repeat-report-warning">
                  <strong>You can finish without a new offspring pattern.</strong>
                  <p>Continuing with this repeated pattern earns less credit than demonstrating a new mix of offspring. Your report will clearly record what you tried and that the new-pattern goal was not met.</p>
                  <p>You can try another cross, or build your report now.</p>
                </aside>
              )}
              {s.route === "regular" && customReportChoice(s, reportCustomId)?.outcome === "wrinkled-yellow" && <p class="checkpoint" data-testid="alternative-report-ready">Your wrinkled-yellow exploration counts. You can build your report; another attempt is optional.</p>}
              {next(
                6,
                s.route === "regular" ? !!customReportChoice(s, reportCustomId) : routeDone(s),
                s.route === "honors"
                  ? "Finish your RF experiment, calculation, and explanations."
                  : "Collect at least 100 offspring and explain the cross you are viewing. A repeated pattern does not prevent you from finishing.",
                s.route === "regular" && customReportChoice(s, reportCustomId)?.outcome === "repeat" ? "Build report with this repeated pattern" : "Build my report",
              )}
            </section>
          </>
        )}
        {s.step === 6 && debriefComplete(s) && (
          <>
            <DebriefPanel session={s} setSession={setS} />
            <Report session={s} />
            <section class="exploration">
              <span class="eyebrow">Optional · keep exploring</span>
              <h2>The garden is still yours.</h2>
              <p>
                Keep your saved offspring, engineer a new cross, or explore
                another generation. Your required experiment records stay
                intact.
              </p>
              <div class="button-row">
                <button
                  class="button"
                  onClick={() => setOpenGarden(!openGarden)}
                  aria-expanded={openGarden}
                >
                  {openGarden
                    ? "Close open garden"
                    : "Open the breeding garden"}
                </button>
                {s.route === "regular" && (
                  <button
                    class="button"
                    onClick={() => setShowHonors(!showHonors)}
                    aria-expanded={showHonors}
                  >
                    {showHonors
                      ? "Close honors exploration"
                      : "Explore honors linkage"}
                  </button>
                )}
                {requiredHonorsComplete(s) && <button class="button" aria-expanded={!!s.rfExploration?.open}
                  onClick={() => setS(prev => ({ ...prev, rfExploration: {
                    trials: prev.rfExploration?.trials ?? [], selectedId: prev.rfExploration?.selectedId ?? "",
                    open: !prev.rfExploration?.open,
                  } }))}>{s.rfExploration?.open ? "Close RF exploration" : "Try another RF"}</button>}
              </div>
              {requiredHonorsComplete(s) && s.rfExploration?.open && <RFExplorationPanel session={s} setSession={setS} />}
              {openGarden && <CustomGarden session={s} setSession={setS} />}
              {showHonors && (
                <Honors
                  session={s}
                  setSession={setS}
                  setNote={setNote}
                  setExp={setExp}
                  saveSeed={saveSeed}
                />
              )}
            </section>
          </>
        )}
        <footer class="lesson-footer">
          <span role="status" data-testid="save-status">
            {saveStatus}
          </span>
          <div>
            <button class="text-button" onClick={() => setHistory(true)}>
              Experiment history
            </button>
            <button class="text-button" onClick={() => setReset(true)}>
              Start a new investigation
            </button>
          </div>
        </footer>
      </main>
      </div>
      {resume && (
        <Modal title="Your garden is waiting" close={() => setResume(false)}>
          <p>
            An investigation is saved in this browser. Resume it, or start fresh
            if you are a different student on this device.
          </p>
          <p>
            <strong>{steps[s.step]}</strong> ·{" "}
            {s.route === "honors" ? "Honors" : "Biology"} ·{" "}
            {
              Object.values(s.experiments).filter((e) => e.offspring.length)
                .length
            }{" "}
            experiments recorded
          </p>
          <div class="button-row">
            <button
              class="button primary"
              data-testid="resume"
              onClick={() => setResume(false)}
            >
              Resume my investigation
            </button>
            <button
              class="button"
              onClick={() => {
                setResume(false);
                setReset(true);
              }}
            >
              Start fresh
            </button>
          </div>
        </Modal>
      )}
      {reset && (
        <Modal title="Start a new investigation?" close={() => setReset(false)}>
          <p>
            This clears the current garden on this device. Download the report
            first if you want to keep your work.
          </p>
          <div class="button-row">
            <button
              class="button"
              onClick={() =>
                download(reportText(s), "mendels-garden-report.txt")
              }
            >
              Download current report
            </button>
            <button
              class="button danger"
              data-testid="confirm-reset"
              onClick={() => {
                setS(newSession());
                setReset(false);
                setOpenGarden(false);
                setShowHonors(false);
              }}
            >
              Clear and start fresh
            </button>
          </div>
        </Modal>
      )}
      {history && (
        <Modal title="Your experiment history" close={() => setHistory(false)}>
          {Object.values(s.experiments).filter((e) => e.offspring.length)
            .length === 0 ? (
            <p>No offspring collected yet.</p>
          ) : (
            Object.values(s.experiments)
              .filter((e) => e.offspring.length)
              .map((e) => (
                <article class="history-item">
                  <h3>
                    {e.title} · {e.offspring.length} offspring
                  </h3>
                  <p>
                    {e.parents
                      .map(
                        (p) =>
                          `${phenotype(p).shape} ${phenotype(p).color} (${p.origin})`,
                      )
                      .join(" × ")}
                  </p>
                  <p>
                    {Object.entries(aggregateCounts(e.offspring).shapeColor)
                      .map(([k, v]) => `${k}: ${v}`)
                      .join(" · ")}
                  </p>
                </article>
              ))
          )}
        </Modal>
      )}
    </div>
  );
}

type SessionSetter = (update: (s: Session) => Session) => void;
function CustomGarden({
  session: s,
  setSession,
  required = false,
  onActiveCross,
}: {
  session: Session;
  setSession: SessionSetter;
  required?: boolean;
  onActiveCross?: (id: string) => void;
}) {
  const prefix = required ? "custom-" : "explore-";
  const [active, setActive] = useState(
    () =>
      Object.keys(s.experiments)
        .filter((id) => id.startsWith(prefix))
        .at(-1) ?? "",
  );
  const [left, setLeft] = useState(""),
    [right, setRight] = useState("");
  const seeds = availableSeeds(s);
  useEffect(() => { onActiveCross?.(active); }, [active, onActiveCross]);
  const e = s.experiments[active];
  const finishRef = useRef<HTMLDivElement>(null);
  const outcome = e ? customOutcome(e, s) : undefined;
  const matched = e ? matchingEarlierCross(e, s)?.title : undefined;
  function seeFinishOptions() {
    finishRef.current?.scrollIntoView({ block: "start", behavior: s.reduceMotion ? "instant" : "smooth" });
    finishRef.current?.focus({ preventScroll: true });
  }
  const setExp = (next: Experiment) =>
    setSession((prev) => ({
      ...prev,
      experiments: { ...prev.experiments, [next.id]: next },
    }));
  function start() {
    const a = seeds.find((p) => p.id === left),
      b = seeds.find((p) => p.id === right);
    if (!a || !b) return;
    const n =
        Object.keys(s.experiments).filter((id) => id.startsWith(prefix))
          .length + 1,
      id = prefix + n;
    setExp(
      makeExperiment(
        id,
        (required ? "Custom cross " : "Exploration cross ") + n,
        [a, b],
      ),
    );
    setActive(id);
  }
  return (
    <section class="custom-garden">
      <p class="lead narrow">
        {required
          ? "Your earlier crosses are the beginning of a garden. Choose seeds, cross them, and use their offspring to explore your next question. You can keep going for more generations."
          : "Choose from any of your earlier harvests. Cross two seeds, self-pollinate one, or save a child and keep growing new generations."}
      </p>
      {required && (
        <aside class="breeding-challenge">
          <strong>Your goal: a NEW mix of offspring</strong>
          <p>Look for different proportions from the earlier crosses—not just a new-looking parent or slightly different random counts. Collect at least 100 offspring and explain what you tried.</p>
          <p>If your first try repeats a pattern, try a wrinkled-yellow parent next: that exploration also counts. You can also finish with a repeated pattern for less credit; the report will record that choice.</p>
          <details class="challenge-hint">
            <summary>Need a starting idea?</summary>
            <p>
              Some targets: roughly 75% round and 25% wrinkled; 75/25 for both shape and color; or 100% yellow offspring. These are examples—other new mixes count too. Use your allele model to choose possible parents. Different random counts alone do not make a new pattern.
            </p>
          </details>
        </aside>
      )}
      <SeedCollection
        expanded={!e}
        session={s}
        onSave={(seed) =>
          setSession((prev) =>
            prev.savedSeeds.some((p) => p.id === seed.id)
              ? prev
              : { ...prev, savedSeeds: [...prev.savedSeeds, seed] },
          )
        }
      />
      <details class="parent-picker" open={!e}>
        <summary>
          {e
            ? "Choose parents for another cross"
            : "Choose the two contributions"}
        </summary>
        <p>
          Using the same seed twice means self-pollination. Seeds with the same
          appearance can have different hidden genes.
        </p>
        <SavedSeedPicker session={s} left={left} right={right} onLeft={setLeft} onRight={setRight}/>
        <button
          class="button primary"
          data-testid="start-custom"
          disabled={!left || !right}
          onClick={start}
        >
          Use these parents
        </button>
      </details>
      {Object.keys(s.experiments).filter((id) => id.startsWith(prefix)).length >
        1 && (
        <SelectField
          id="custom-experiment"
          label="Review one of your crosses"
          value={active}
          onChange={setActive}
          options={Object.values(s.experiments)
            .filter((x) => x.id.startsWith(prefix))
            .map((x) => [
              x.id,
              x.title + " · " + x.offspring.length + " offspring",
            ])}
        />
      )}
      {e && (
        <ExperimentPanel
          key={e.id}
          experiment={e}
          onChange={setExp}
          onHarvest={(n) =>
            setSession((prev) => harvest(prev, prev.experiments[e.id], n))
          }
          onSave={(p) =>
            setSession((prev) =>
              prev.savedSeeds.some((x) => x.id === p.id)
                ? prev
                : { ...prev, savedSeeds: [...prev.savedSeeds, p] },
            )
          }
          session={s}
          free
          collectionNotice={required && e.offspring.length >= 100 ? <div class="custom-progress-cue" role="status" data-testid="custom-progress-cue">
            <strong>{outcome === "new-pattern" ? "New offspring pattern found — ready to explain." : outcome === "wrinkled-yellow" ? "Wrinkled-yellow exploration counts — another attempt is optional." : `This mix repeats ${matched ?? "an earlier cross"}. You can still finish.`}</strong>
            <button class="button primary" onClick={seeFinishOptions}>Review this result and finish ↓</button>
          </div> : undefined}
        />
      )}
      <div ref={finishRef} tabIndex={-1} class="custom-finish-options" data-testid="custom-finish-options">
      {required && e && e.offspring.length >= 100 && (
        <aside class="checkpoint" data-testid="custom-pattern-feedback">
          <strong>{outcome === "new-pattern" ? "A new offspring pattern." : outcome === "wrinkled-yellow" ? "Wrinkled-yellow exploration accepted." : `This pattern matches ${matched ?? "an earlier cross"}.`}</strong>
          <p>{outcome === "new-pattern" ? "Explain how your parent choices account for the offspring, then build your report."
            : outcome === "wrinkled-yellow" ? "You tested a wrinkled-yellow parent. This counts as the alternative exploration, even though its expected proportions match an earlier cross. Explain what happened; you do not need another attempt."
            : "A new parent can still produce a familiar mix of offspring. Explain what you tried below. You can try again with a wrinkled-yellow parent, or finish now for less credit without meeting the new-pattern goal."}</p>
          {outcome === "repeat" && <p class="custom-target-hint"><strong>Want a target?</strong> Try for roughly <strong>75% round / 25% wrinkled</strong>, <strong>75/25 for both shape and color</strong>, or <strong>100% yellow offspring</strong>. Other new mixes count too. Use your parent allele ideas to plan the cross.</p>}
        </aside>
      )}
      {required && e ? (
        <TextAnswer
          id="answer-custom"
          label={noteLabels.custom}
          value={e.note}
          onChange={(v) => setExp({ ...e, note: v })}
        />
      ) : (
        e && (
          <TextAnswer
            id="exploration-note"
            label="What did this cross help you discover? (optional)"
            value={e.note}
            onChange={(v) => setExp({ ...e, note: v })}
          />
        )
      )}
      </div>
    </section>
  );
}
function Honors({
  session: s,
  setSession,
  setNote,
  setExp,
  saveSeed,
}: {
  session: Session;
  setSession: SessionSetter;
  setNote: (k: string, v: string) => void;
  setExp: (e: Experiment) => void;
  saveSeed: (p: Seed) => void;
}) {
  const [requestedTab, setTab] = useState(
    honorsReady(s) && s.experiments["honors-investigate"]
      ? "honors-investigate"
      : "honors-observe",
  );
  const [rf, setRf] = useState("17"),
    [feedback, setFeedback] = useState("");
  const tab = requestedTab === "honors-investigate" && honorsReady(s) ? requestedTab : "honors-observe";
  const e = getExperiment(s, tab),
    observed = (s.experiments["honors-observe"]?.offspring.length ?? 0) >= 100;
  const familyReady = !!s.honorsFamilySeen || !!s.honorsDecision ||
    Object.values(s.experiments).some(experiment => experiment.linked && experiment.phase !== "choose");
  const testcrossStart = useRef<HTMLDivElement>(null);
  const previousCheckpoint = useRef({ observed, decided: !!s.honorsDecision });
  useEffect(() => {
    const previous = previousCheckpoint.current;
    const target = !previous.decided && s.honorsDecision
      ? "honors-explanation-heading"
      : !previous.observed && observed ? "honors-decision-heading" : null;
    previousCheckpoint.current = { observed, decided: !!s.honorsDecision };
    if (target && tab === "honors-observe") {
      const heading = document.getElementById(target);
      heading?.focus({ preventScroll: true });
      heading?.scrollIntoView({ block: "start", behavior: s.reduceMotion ? "instant" : "smooth" });
    }
  }, [observed, s.honorsDecision, tab, s.reduceMotion]);
  const c = aggregateCounts(e.offspring);
  const classes = (s.notes.rfClasses ?? "").split(",").filter(Boolean);
  const keys = [
    "round-tall",
    "round-short",
    "wrinkled-tall",
    "wrinkled-short",
  ] as const;
  const note = (key: string) => (
    <TextAnswer
      id={"answer-" + key}
      label={noteLabels[key]}
      value={s.notes[key] ?? ""}
      onChange={(v) => setNote(key, v)}
    />
  );
  function check() {
    if (
      classes.length !== 2 ||
      !classes.includes("round-short") ||
      !classes.includes("wrinkled-tall")
    ) {
      setFeedback(
        "Revisit the founding combinations: round + tall and wrinkled + short. Which offspring show a new combination?",
      );
      return;
    }
    const a = Number(s.notes.rfCount1),
      b = Number(s.notes.rfCount2),
      total = Number(s.notes.rfTotal),
      result = Number(s.notes.rfResult);
    if (
      !["rfCount1", "rfCount2", "rfTotal", "rfResult"].every((k) =>
        s.notes[k]?.trim(),
      )
    ) {
      setFeedback(
        "Fill in both recombinant counts, the total, and your calculated percentage.",
      );
      return;
    }
    const first = c.shapeHeight["round-short"],
      second = c.shapeHeight["wrinkled-tall"];
    if (
      !((a === first && b === second) || (a === second && b === first)) ||
      total !== c.total
    ) {
      setFeedback(
        "Use the two recombinant counts from this table, and include ALL offspring in the denominator.",
      );
      return;
    }
    const actual = ((a + b) / total) * 100;
    setFeedback(
      Math.abs(result - actual) <= 0.11
        ? "Your calculation matches the data: " +
            actual.toFixed(1) +
            "%. Now compare that estimate with the setting."
        : "Check the arithmetic: add the two recombinant groups, divide by all offspring, then multiply by 100.",
    );
  }
  const experimentPanel = (
    <ExperimentPanel
      key={e.id}
      experiment={e}
      onChange={setExp}
      onHarvest={(n) => {
        setFeedback("");
        setSession((prev) => harvest(prev, getExperiment(prev, tab), n));
      }}
      onSave={saveSeed}
      session={s}
    />
  );
  return (
    <section class="honors">
      <p class="lead narrow">
        Add one trait: mature plant height. Tall and short plants are compared
        at the same age. Compare shape + color, shape + height, and color + height.
      </p>
      <HonorsFamily ready={familyReady} onReady={() => {
        setSession(prev => ({ ...prev, honorsFamilySeen: true }));
        requestAnimationFrame(() => {
          testcrossStart.current?.focus({ preventScroll: true });
          testcrossStart.current?.scrollIntoView({ block: "start", behavior: s.reduceMotion ? "instant" : "smooth" });
        });
      }} />
      {familyReady && <div ref={testcrossStart} tabIndex={-1} class="honors-workspace">
      <div class="segmented honors-tabs">
        <button
          aria-pressed={tab === "honors-observe"}
          onClick={() => setTab("honors-observe")}
        >
          1. Compare trait pairings
        </button>
        <button
          disabled={!honorsReady(s)}
          aria-pressed={tab === "honors-investigate"}
          onClick={() => setTab("honors-investigate")}
        >
          2. Test your own RF
        </button>
      </div>
      {tab === "honors-investigate" && e.phase === "choose" && (
        <section class="rf-setting">
          <h2>Set a new recombination frequency.</h2>
          <p>
            Choose 1–49%, excluding the starting setting of 10%. The setting
            controls the chance of a recombinant contribution; the sample
            estimates it.
          </p>
          <label class="field" for="rf-setting">
            <span>RF setting (%)</span>
            <input
              id="rf-setting"
              data-testid="rf-setting"
              type="number"
              min="1"
              max="49"
              step="1"
              value={rf}
              onInput={(ev) => setRf(ev.currentTarget.value)}
            />
          </label>
          <button
            class="button"
            data-testid="set-rf"
            disabled={
              !Number.isInteger(Number(rf)) ||
              Number(rf) < 1 ||
              Number(rf) > 49 ||
              Number(rf) === 10
            }
            onClick={() => setExp({ ...e, rf: Number(rf) })}
          >
            Use this RF
          </button>
          {rf.trim() && Number.isFinite(Number(rf)) && Number(rf) >= 0 && Number(rf) <= 50 && <><p class="small">Preview for this RF setting:</p><ChromosomeModel rf={Number(rf)} /></>}
        </section>
      )}
      {(tab === "honors-observe" || (s.experiments[tab] && e.rf !== 10)) && (
        <>
          {tab === "honors-investigate" && (
            <div><div class="setting-badge">RF setting: {e.rf}%</div>{e.phase !== "choose" && <details><summary>Revisit the F1 trihybrid’s chromosomes</summary><ChromosomeModel rf={e.rf} /></details>}</div>
          )}
          {tab === "honors-observe" && observed ? (
            <details class="completed-experiment">
              <summary>Completed testcross · {e.offspring.length} offspring · reopen garden</summary>
              {experimentPanel}
            </details>
          ) : (
            experimentPanel
          )}
        </>
      )}
      {tab === "honors-observe" && observed && (
        <HonorsDecision session={s} setSession={setSession} setNote={setNote} onContinue={() => setTab("honors-investigate")} />
      )}
      {tab === "honors-investigate" && e.offspring.length > 0 && (
        <section class="reflection rf-work">
          <h2>Estimate RF from your offspring.</h2>
          <p>
            Collect at least 500 offspring. Select the two combinations that
            differ from the hybrid’s inherited round + tall / wrinkled + short
            combinations.
          </p>
          <fieldset>
            <legend>Which offspring are recombinant?</legend>
            <div class="two-fields">
              {keys.map((k) => (
                <label class="check-choice">
                  <input
                    type="checkbox"
                    data-testid={"recombinant-" + k}
                    checked={classes.includes(k)}
                    onChange={(ev) => {
                      setFeedback("");
                      setNote(
                        "rfClasses",
                        (ev.currentTarget.checked
                          ? [...classes, k]
                          : classes.filter((x) => x !== k)
                        ).join(","),
                      );
                    }}
                  />
                  {k.replace("-", " + ")}
                </label>
              ))}
            </div>
          </fieldset>
          <table>
            <caption>Your current sample · RF setting {e.rf}%</caption>
            <thead>
              <tr>
                <th scope="col">Shape + height</th>
                <th scope="col">Count</th>
              </tr>
            </thead>
            <tbody>
              {keys.map((k) => (
                <tr class={classes.includes(k) ? "selected-row" : ""}>
                  <th scope="row">{k.replace("-", " + ")}</th>
                  <td>{c.shapeHeight[k]}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">All offspring</th>
                <td>{c.total}</td>
              </tr>
            </tfoot>
          </table>
          <p class="equation-label">
            RF = (recombinant group 1 + recombinant group 2) ÷ all offspring ×
            100
          </p>
          <div class="rf-inputs">
            {[
              ["rfCount1", "First recombinant count"],
              ["rfCount2", "Second recombinant count"],
              ["rfTotal", "Total offspring"],
              ["rfResult", "My calculated RF (%)"],
            ].map(([id, label]) => (
              <label class="field" for={id}>
                <span>{label}</span>
                <input
                  id={id}
                  data-testid={id}
                  type="number"
                  min="0"
                  step={id === "rfResult" ? ".1" : "1"}
                  value={s.notes[id] ?? ""}
                  onInput={(ev) => {
                    setFeedback("");
                    setNote(id, ev.currentTarget.value);
                  }}
                />
              </label>
            ))}
          </div>
          <button class="button" data-testid="check-rf" onClick={check}>
            Check my calculation
          </button>
          <p role="status" data-testid="rf-feedback">
            {feedback}
          </p>
          {note("honorsCompare")}
          {note("honorsMap")}
          <details>
            <summary>What can RF tell us about a map?</summary>
            <p>
              Genes with a lower RF are usually closer together. For short
              intervals, 1% recombination approximates 1 map unit (1 cM).
              Multiple crossovers can hide recombination, so larger RF values
              are not a simple physical ruler. An RF near 50% cannot establish
              whether genes are on different chromosomes.
            </p>
          </details>
        </section>
      )}
      <p class="model-note">
        This is a configured teaching model, not a reconstruction of the
        historical locations of Mendel’s genes.
      </p>
      </div>}
    </section>
  );
}
function Report({ session: s }: { session: Session }) {
  const [visible, setVisible] = useState(false),
    [status, setStatus] = useState("");
  const complete = coreComplete(s) && routeDone(s) && debriefComplete(s);
  const report =
    reportText(s) +
    "\nRequired investigation: " +
    (complete ? "complete" : "incomplete") +
    "\n";
  async function copy() {
    try {
      await navigator.clipboard.writeText(report);
      setStatus("Report copied. Paste it into your document.");
    } catch {
      setVisible(true);
      setStatus("Select and copy the report below, or download it.");
    }
  }
  return (
    <section class="report">
      <span class="eyebrow">Your record of the investigation</span>
      <h2>
        {complete
          ? "Your report is ready."
          : "Finish your explanations, then take your report."}
      </h2>
      <p>
        Includes your first predictions, actual counts, parent sources, and
        explanations. Your initial guesses, keep/revise decision, and submitted
        starter models remain visible alongside your final explanation.
      </p>
      <div class="button-row">
        <button class="button primary" data-testid="copy-report" onClick={copy}>
          Copy report
        </button>
        <button
          class="button"
          data-testid="download-report"
          onClick={() => download(report, "mendels-garden-report.txt")}
        >
          Download text file
        </button>
        <button
          class="text-button"
          data-testid="show-report"
          aria-expanded={visible}
          onClick={() => setVisible(!visible)}
        >
          {visible ? "Hide report" : "Read report"}
        </button>
      </div>
      <p role="status">{status}</p>
      {visible && (
        <label class="field" for="report-text">
          <span>Copyable investigation report</span>
          <textarea
            id="report-text"
            data-testid="report-text"
            readOnly
            rows={22}
            value={report}
          />
        </label>
      )}
    </section>
  );
}
