import { ChromosomeModel } from "./ChromosomeModel";
import { aggregateCounts, colorHeightCounts } from "./genetics";
import { Help, TextAnswer } from "./Widgets";
import { type Session } from "./state";
import { canCommitHonors, canReviewHonors, commitHonors, finishHonorsReview, honorsReady, pairNames } from "./honorsInquiry";

export function HonorsDecision({ session: s, setSession, setNote, onContinue }: {
  session: Session;
  setSession: (update: (s: Session) => Session) => void;
  setNote: (key: string, value: string) => void;
  onContinue: () => void;
}) {
  const decision = s.honorsDecision;
  const counts = decision?.counts ?? aggregateCounts(s.experiments["honors-observe"]?.offspring ?? []);
  if (counts.total < 100) return null;
  const ready = honorsReady(s);
  const originalHeight = counts.shapeHeight["round-tall"] + counts.shapeHeight["wrinkled-short"];
  const colorShares = Object.values(counts.shapeColor).map(n => 100 * n / counts.total);
  const colorHeight = colorHeightCounts(counts);
  const colorHeightShares = Object.values(colorHeight).map(n => 100 * n / counts.total);
  const choose = (id: string, label: string) => <label class="field" for={id}>
    <span>{label}</span>
    <select id={id} data-testid={id} value={s.notes[id] ?? ""} onChange={ev => setNote(id, ev.currentTarget.value)}>
      <option value="">Choose a pairing…</option>
      {Object.entries(pairNames).filter(([value]) => value !== "both").map(([value, name]) => <option value={value}>{name}</option>)}
    </select>
  </label>;
  return <section class="reflection honors-decision" data-testid="honors-decision">
    <h2 id="honors-decision-heading" tabIndex={-1}>Which trait pairing looks linked?</h2>
    <p>Testcross: <strong>hybrid round yellow tall × wrinkled green short tester</strong>.
      All three tables describe the same {counts.total} offspring{decision ? " recorded with your first choice" : ""}.</p>
    <div class="honors-evidence">
      {([ ["Shape + color", counts.shapeColor], ["Shape + height", counts.shapeHeight], ["Color + height", colorHeight] ] as const).map(([label, rows]) => <table>
        <caption>{label}</caption>
        <thead><tr><th scope="col">Appearance</th><th scope="col">Count</th><th scope="col">%</th></tr></thead>
        <tbody>{Object.entries(rows).map(([key, count]) => <tr>
          <th scope="row">{key.replace("-", " + ")}</th><td>{count}</td><td>{(100 * count / counts.total).toFixed(1)}%</td>
        </tr>)}</tbody>
      </table>)}
    </div>
    {!decision ? <>
      <details class="honors-clue"><summary>What pattern should I look for?</summary>
        <p>In this testcross, independently assorted genes predict four combinations in roughly equal numbers. Linked genes are close enough on one chromosome that the original combinations tend to travel together more often. Crossing over can still produce other combinations.</p>
        <p>The hybrid’s original parents were round yellow tall and wrinkled green short. Compare all three tables: which pairing favors those original combinations?</p>
        <p>The tester contributes recessive alleles, so each offspring’s appearance lets you infer which versions the hybrid passed on.</p>
      </details>
      {choose("honorsPair", "My first choice: which pairing is linked?")}
      <TextAnswer id="honorsEvidence" label="Compare the three pairings to explain your choice. Which combinations are common, and which are rare?" value={s.notes.honorsEvidence ?? ""} onChange={v => setNote("honorsEvidence", v)} />
      <p class="hint">Commit your choice to see the explanation. Your first idea stays in your report; you can revise it next.</p>
      <button class="button primary" data-testid="commit-honors" disabled={!canCommitHonors(s)} onClick={() => setSession(commitHonors)}>Record my choice & compare</button>
    </> : <>
      <div class="recorded-honors-choice"><strong>Your recorded first choice: {pairNames[decision.pair]}</strong><p>{decision.reason}</p></div>
      <section class="honors-explanation" data-testid="honors-explanation">
        <h3 id="honors-explanation-heading" tabIndex={-1}>In this model, shape + height are linked.</h3>
        <p>Your recorded sample: <strong>{originalHeight}/{counts.total}</strong> offspring are round + tall or wrinkled + short, the original height combinations. The four shape + color groups each make up <strong>{Math.min(...colorShares).toFixed(1)}–{Math.max(...colorShares).toFixed(1)}%</strong>.</p>
        <p>Color + height also assort independently in this model. Those four groups each make up <strong>{Math.min(...colorHeightShares).toFixed(1)}–{Math.max(...colorHeightShares).toFixed(1)}%</strong> of your recorded sample. Color is independent of each of the other two traits.</p>
        <p>Linkage favors the original combinations. Independent assortment predicts four equal shares in this testcross. These are expected patterns; a random sample need not match them exactly.</p>
        <p>The tester supplies only recessive versions. Its contribution does not mask the hybrid’s alleles, so the offspring reveal what the hybrid passed on. This is why we use a testcross to compare the pairings.</p>
        <Help topic="linkage" label="See chromosomes and crossing over" />
      </section>
      {ready ? <>
        <p><strong>{decision.pair === decision.review!.pair ? "Kept" : "Revised"} choice: {pairNames[decision.review!.pair]}</strong></p>
        <p>{decision.review!.explanation}</p>
        <ChromosomeModel rf={s.experiments["honors-observe"]?.rf ?? 10} />
        <button class="button primary" onClick={onContinue}>Investigate a new RF</button>
      </> : <>
        {choose("honorsFinalPair", "After comparing: which pairing will I keep or revise to?")}
        {!!s.notes.honorsFinalPair && s.notes.honorsFinalPair !== "shape-height" && <p role="status">Recheck the explanation and the common combinations in the shape + height table before continuing.</p>}
        <TextAnswer id="honorsReview" label="Keep or revise? Explain how the counts support your choice and why the recessive tester makes this pattern visible." value={s.notes.honorsReview ?? ""} onChange={v => setNote("honorsReview", v)} />
        <button class="button primary" data-testid="finish-honors-review" disabled={!canReviewHonors(s)} onClick={() => setSession(finishHonorsReview)}>Save my explanation & unlock RF</button>
      </>}
    </>}
  </section>;
}
