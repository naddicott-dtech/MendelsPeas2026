import { useState } from "preact/hooks";
import { ChromosomeModel } from "./ChromosomeModel";
import { ExperimentPanel, SelectField } from "./Widgets";
import { aggregateCounts } from "./genetics";
import type { Session } from "./state";
import { checkRFTrial, harvestRFTrial, recombinantCount, requiredHonorsComplete, rfPredictions, startRFTrial, updateRFTrial, validExplorationRf } from "./rfExploration";

export function RFExplorationPanel({ session: s, setSession }: {
  session: Session; setSession: (update: (s: Session) => Session) => void;
}) {
  const exploration = s.rfExploration;
  const active = exploration?.trials.find(t => t.experiment.id === exploration.selectedId);
  const [preparing, setPreparing] = useState(!active);
  const [rf, setRf] = useState("1");
  const [prediction, setPrediction] = useState("");
  if (!requiredHonorsComplete(s)) return null;
  const valid = !!rf.trim() && validExplorationRf(Number(rf));
  const experiments = [s.experiments["honors-observe"], s.experiments["honors-investigate"],
    ...(exploration?.trials.map(t => t.experiment) ?? [])].filter(e => e?.offspring.length);
  const keys = ["round-tall", "round-short", "wrinkled-tall", "wrinkled-short"] as const;
  const trial = active?.experiment;
  return <section class="rf-exploration" aria-label="Optional RF experiments">
    <h2>Try another RF</h2>
    <p>Same F1 trihybrid × recessive tester, with a new RF setting and a fresh sample. Your required experiment and report stay as they are. No extra writing is needed.</p>
    {preparing ? <section class="rf-trial-setup">
      <h3>Set up your next experiment</h3>
      <label class="field" for="extra-rf"><span>New RF setting (%) · 0–50</span>
        <input id="extra-rf" type="number" min="0" max="50" step="1" value={rf} onInput={ev => setRf(ev.currentTarget.value)} />
      </label>
      <input type="range" aria-label="Adjust new RF setting" min="0" max="50" step="1" value={valid ? Number(rf) : 0} onInput={ev => setRf(ev.currentTarget.value)} />
      {valid ? <><p class="small">Preview for your next experiment · the R–T gap changes with the RF setting.</p><ChromosomeModel rf={Number(rf)} /></> : <p role="status">Choose a whole-number RF from 0 to 50.</p>}
      <p>Original combinations: round + tall and wrinkled + short. Recombinant combinations: round + short and wrinkled + tall.</p>
      <SelectField id="extra-rf-prediction" label="What pattern do you predict?" options={rfPredictions} value={prediction} onChange={setPrediction} />
      <div class="button-row"><button class="button primary" disabled={!valid || !prediction} onClick={() => {
        setSession(prev => startRFTrial(prev, Number(rf), prediction)); setPreparing(false); setPrediction("");
      }}>Start this RF experiment</button>
      {active && <button class="button" onClick={() => setPreparing(false)}>Return to current experiment</button>}</div>
    </section> : <>
      <button class="button" onClick={() => setPreparing(true)}>Set up another RF</button>
      {(exploration?.trials.length ?? 0) > 1 && <SelectField id="rf-trial-choice" label="Revisit an optional experiment" placeholder="Choose an experiment"
        value={exploration!.selectedId} options={exploration!.trials.map(t => [t.experiment.id, `${t.experiment.title} · RF ${t.experiment.rf}% · ${t.experiment.offspring.length} offspring`])}
        onChange={id => { if (id) setSession(prev => ({ ...prev, rfExploration: { ...prev.rfExploration!, selectedId: id } })); }} />}
      {active && trial && <>
        <h3>{trial.title} · RF {trial.rf}%</h3>
        <details><summary>See this experiment’s trihybrid chromosomes</summary><ChromosomeModel rf={trial.rf} /></details>
        <ExperimentPanel key={trial.id} session={s} experiment={trial}
          predictionChoices={rfPredictions} allowSeedSaving={false} onSave={() => {}}
          onChange={experiment => setSession(prev => updateRFTrial(prev, trial.id, current => ({ ...current, experiment: { ...experiment, rf: current.experiment.rf, parents: current.experiment.parents } })))}
          onHarvest={count => setSession(prev => harvestRFTrial(prev, trial.id, count))} />
        {trial.offspring.length > 0 && <section class="rf-optional-check">
          <h3>Check an RF estimate · optional</h3>
          <p>Recombinants: {aggregateCounts(trial.offspring).shapeHeight["round-short"]} round + short and {aggregateCounts(trial.offspring).shapeHeight["wrinkled-tall"]} wrinkled + tall. Total: {trial.offspring.length} offspring.</p>
          <p class="small">Add the two recombinant counts, divide by all offspring, then multiply by 100.</p>
          <label class="field" for="extra-rf-estimate"><span>My calculated RF (%)</span>
            <input id="extra-rf-estimate" type="number" min="0" max="100" step="any" value={active.estimate}
              onInput={ev => { const estimate = ev.currentTarget.value; setSession(prev => updateRFTrial(prev, trial.id, current => ({ ...current, estimate, check: undefined }))); }} />
          </label>
          <button class="button" disabled={!active.estimate.trim() || !Number.isFinite(Number(active.estimate))} onClick={() => setSession(prev => checkRFTrial(prev, trial.id))}>Check this estimate</button>
          {active.check && <p role="status">{active.check.correct ? `Your calculation matches this sample: ${(100 * recombinantCount(trial) / trial.offspring.length).toFixed(1)}%. The setting was ${trial.rf}%.` : "Check the arithmetic using the recombinant counts and total above. The calculated RF can differ from the setting because this is a random sample."}</p>}
        </section>}
      </>}
    </>}
    <h3>Compare your experiments</h3>
    <p class="small">All four groups share the same total. Larger samples usually give a more stable estimate.</p>
    <div class="rf-comparison-scroll" role="region" aria-label="RF experiment comparison" tabIndex={0}>
      <table class="rf-comparison"><thead><tr><th>Experiment</th><th>RF setting</th><th>Offspring</th>{keys.map(k => <th>{k.replace("-", " + ")}</th>)}</tr></thead>
        <tbody>{experiments.map(e => { const c = aggregateCounts(e.offspring); return <tr>
          <th scope="row">{e.id === "honors-observe" ? "First testcross" : e.id === "honors-investigate" ? "Required RF experiment" : e.title}</th>
          <td>{e.rf}%</td><td>{c.total}</td>{keys.map(k => <td>{(100 * c.shapeHeight[k] / c.total).toFixed(1)}%<small>{c.shapeHeight[k]}/{c.total}</small></td>)}
        </tr>; })}</tbody>
      </table>
    </div>
  </section>;
}
