import { useEffect, useRef, useState } from 'preact/hooks';
import type { Session } from './state';
import { aggregateCounts } from './genetics';
import { finishDebrief } from './inquiry';
import { advanceTrace, contributionLabel, emptyTraceAnswers, nextTraceCase, recordTraceAttempt, traceCases, traceFeedback, traceHelp, traceNeedsHelpAllowed, type TraceAnswers } from './contributionTrace';

type Props = { session: Session; setSession: (fn: (s: Session) => Session) => void };
export function ContributionTrace({ session: s, setSession }: Props) {
  const c = nextTraceCase(s), cases = traceCases(s);
  const [answers, setAnswers] = useState<TraceAnswers>(emptyTraceAnswers);
  const heading = useRef<HTMLHeadingElement>(null);
  const priorCase = useRef(c?.id);
  useEffect(() => {
    setAnswers(emptyTraceAnswers());
    if (priorCase.current !== c?.id) heading.current?.focus();
    priorCase.current = c?.id;
  }, [c?.id]);
  if (!c) {
    const unresolved = Object.values(s.debrief?.trace ?? {}).filter(r => r.outcome === 'needs-help').length;
    return <section class="checkpoint contribution-trace" aria-label="Contribution checks complete">
      <h3 ref={heading} tabIndex={-1}>Your contribution checks are recorded</h3>
      <p>{unresolved ? `${unresolved} check${unresolved === 1 ? ' still needs' : 's still need'} help. That stays in your report; it is not marked as understanding.` : 'You traced which copies could travel and whether they could make a green pea.'}</p>
      <p>Your original guesses, retries, and help requests stay in your report.</p>
      <button class="button primary" data-testid="finish-debrief" onClick={() => setSession(finishDebrief)}>Finish debrief</button>
    </section>;
  }
  const record = s.debrief?.trace?.[c.id], last = record?.attempts.at(-1);
  const unchanged = last && JSON.stringify(last.answers) === JSON.stringify(answers);
  const success = last?.kind === 'check' && last.correct && unchanged;
  const helped = record?.attempts.some(a => a.kind === 'help');
  const total = aggregateCounts(s.experiments['self-yellow']?.offspring ?? []);
  const upper = c.dominant === 'green' ? 'G' : 'Y';
  const options = [upper, upper.toLowerCase(), upper + upper.toLowerCase()];
  const set = (field: keyof TraceAnswers, value: string) => setAnswers(a => ({ ...a, [field]: value }));
  return <section class="checkpoint contribution-trace" data-testid="contribution-trace">
    <span class="eyebrow">Color only · check {cases.findIndex(item => item.id === c.id)+1} of {cases.length}</span>
    <h3 ref={heading} tabIndex={-1}>{c.title}</h3>
    <p>{c.context}</p>
    <div class="trace-context">
      <svg width="82" height="82" viewBox="0 0 82 82" role="img" aria-label={`Parent has two color copies: ${c.pair[0]} and ${c.pair[1]}`}>
        <circle cx="41" cy="41" r="38" fill="#edf2df" stroke="#64814d" stroke-width="2"/>
        <path d="M41 3V79" stroke="#64814d"/>
        <text x="23" y="51" text-anchor="middle" font-size="28" fill="#263e31">{c.pair[0]}</text>
        <text x="59" y="51" text-anchor="middle" font-size="28" fill="#263e31">{c.pair[1]}</text>
      </svg>
      <div><strong>Parent: {c.pair}</strong><p class="small">Your key here: {upper} = {c.dominant} (dominant); {upper.toLowerCase()} = {c.dominant === 'green' ? 'yellow' : 'green'}.</p></div>
    </div>
    {c.id !== 'new-seed' && <p class="trace-observation">Actual yellow starter self-cross: <strong>{total.color.yellow} yellow and {total.color.green} green / {total.total}</strong>. {c.id === 'earlier' ? 'We are checking what your earlier model would allow.' : 'Can your checked model account for a green offspring?'}</p>}
    <p class="small">Select every version that could be passed. <strong>Only one copy travels each time.</strong> Pollen and egg each get a separate draw.</p>
    <div class="trace-draws">{(['pollen', 'egg'] as const).map(field => <fieldset>
      <legend>{field === 'pollen' ? 'Pollen could pass…' : 'An egg could contribute…'}</legend>
      <div class="trace-options">{options.map(option => <label><input type="radio" name={`trace-${c.id}-${field}`} checked={answers[field] === option} onChange={() => set(field, option)}/>{contributionLabel(option)}</label>)}</div>
    </fieldset>)}</div>
    <fieldset class="trace-green"><legend>{c.id === 'new-seed' ? 'Could a green pea appear among 1,000 offspring?' : 'Could these contributions make a green pea under this key?'}</legend>
      <div class="trace-options">{[['yes','Yes'],['no','No']].map(([value,label]) => <label><input type="radio" name={`trace-${c.id}-green`} checked={answers.green === value} onChange={() => set('green',value)}/>{label}</label>)}</div>
    </fieldset>
    <div class="help-row">
      <button class="button primary" disabled={!answers.pollen || !answers.egg || !answers.green || !!success} onClick={() => setSession(prev => recordTraceAttempt(prev,c.id,answers,'check'))}>Check my contributions</button>
      <button class="text-button" onClick={() => setSession(prev => recordTraceAttempt(prev,c.id,answers,'help'))}>I don’t know how to predict this yet</button>
    </div>
    {!answers.pollen || !answers.egg || !answers.green ? <p class="small">Choose pollen, egg, and whether green is possible—or use the help button.</p> : null}
    {last?.kind === 'check' && unchanged && <div class="checkpoint trace-feedback" role="status">
      <strong>{success ? 'Those contributions fit this model.' : 'Try the contributions again.'}</strong><p>{traceFeedback(c,answers)}</p>
      {success && c.id === 'earlier' && answers.green === 'no' && <p>Your old model allows no green offspring, yet your starter made {total.color.green}. That is why it needs revision.</p>}
      {success && c.id === 'starter' && <p>Across many self-cross offspring, the equally likely pairs are YY, Yy, yY, and yy: about 3 yellow for each green. The two mixed pairs have the same genotype.</p>}
    </div>}
    {helped && !success && <details class="trace-example" open={last?.kind === 'help'}><summary>Worked example · then try the choices again</summary><p>{traceHelp(c)}</p><p>Use the choices above for a retry. Asking for help stays in your record.</p></details>}
    {success && <button class="button primary" onClick={() => setSession(prev => advanceTrace(prev,c.id))}>{c.id === 'new-seed' ? 'Record this check' : 'Next contribution check'}</button>}
    {!success && traceNeedsHelpAllowed(record) && <button class="text-button" onClick={() => setSession(prev => advanceTrace(prev,c.id,true))}>I still need help with this — record and continue</button>}
  </section>;
}
