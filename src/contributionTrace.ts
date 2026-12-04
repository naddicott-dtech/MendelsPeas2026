import type { Session } from './state';

export type TraceAnswers = { pollen: string; egg: string; green: string };
export type TraceCase = { id: string; title: string; pair: string; dominant: string; context: string };
export type TraceAttempt = { kind: 'check' | 'help'; answers: TraceAnswers; correct: boolean };
export type TraceRecord = { attempts: TraceAttempt[]; outcome?: 'resolved' | 'needs-help' };
export type ContributionTrace = Record<string, TraceRecord>;
export const emptyTraceAnswers = (): TraceAnswers => ({ pollen: '', egg: '', green: '' });

export function traceCases(s: Session): TraceCase[] {
  const first = s.debrief?.attempts[0]?.model;
  const cases: TraceCase[] = [];
  const earlierKey = s.modelReview?.previous.colorDominant ?? s.experiments['cross-2']?.firstPrediction?.colorDominant;
  if (earlierKey === 'green') {
    cases.push({ id: 'earlier', title: 'Trace your earlier color key', pair: 'gg', dominant: 'green',
      context: 'Your recorded Cross 2 key used G = green. With that key, a yellow starter would have to be gg. Trace that self-cross prediction, not the plant’s revealed genes.' });
  } else if (first && (first.colorDominant === 'green' ? /^[Gg]{2}$/.test(first.leftColor) : first.colorDominant === 'yellow' && /^[Yy]{2}$/.test(first.leftColor)) &&
      (first.colorDominant !== 'yellow' || !['Yy', 'yY'].includes(first.leftColor))) {
    cases.push({ id: 'earlier', title: 'Trace your first starter model', pair: first.leftColor,
      dominant: first.colorDominant, context: 'This is your first submitted model for the original yellow starter, not its revealed genes. Self-pollinate it using that key.' });
  }
  cases.push({ id: 'starter', title: 'Make sense of the yellow starter', pair: 'Yy', dominant: 'yellow',
    context: 'Now trace your checked model for the original yellow starter. The pollen and egg come from the same plant, with a separate draw for each.' });
  cases.push({ id: 'new-seed', title: 'Try a different yellow seed', pair: 'YY', dominant: 'yellow',
    context: 'A different yellow seed is proposed to be YY. It self-pollinates. Could it produce a green pea if you collected 1,000 offspring?' });
  return cases;
}
export function traceOptions(c: TraceCase): string[] {
  const upper = c.dominant === 'green' ? 'G' : 'Y';
  return [upper, upper.toLowerCase(), upper + upper.toLowerCase()];
}
export function contributionLabel(value: string): string {
  return value.length === 2 ? `${value[0]} or ${value[1]} (one at a time)` : `${value} only`;
}
export function traceExpected(c: TraceCase): TraceAnswers {
  const options = traceOptions(c);
  const copies = new Set(c.pair);
  const possible = copies.size === 2 ? options[2] : c.pair[0];
  const greenAllele = c.dominant === 'green' ? 'G' : 'y';
  return { pollen: possible, egg: possible, green: copies.has(greenAllele) ? 'yes' : 'no' };
}
export function traceCorrect(c: TraceCase, a: TraceAnswers): boolean {
  const expected = traceExpected(c);
  return (['pollen', 'egg', 'green'] as const).every(key => a[key] === expected[key]);
}
export function traceHelp(c: TraceCase): string {
  const a = traceExpected(c);
  const contributions = contributionLabel(a.pollen);
  return `The plant has ${c.pair}. Pollen can supply ${contributions}; the egg can supply ${contributions}. Each contributes ONE copy to each seed. ` +
    (c.pair === 'Yy' || c.pair === 'yY'
      ? 'Choosing y for pollen and y for egg makes yy, a green seed. The other possible pairs have Y and look yellow.'
      : `Every pairing ${a.pollen.length === 1 ? `is ${c.pair[0]}${c.pair[0]}` : 'uses these available versions'}. ` +
        (a.green === 'yes' ? 'This key allows a green seed.' : 'This key allows no green seed. More offspring cannot create an allele the parent cannot pass on.'));
}
export function traceFeedback(c: TraceCase, a: TraceAnswers): string {
  const expected = traceExpected(c);
  if (a.pollen !== expected.pollen || a.egg !== expected.egg)
    return `Look at the two copies in ${c.pair}. Select every version that could travel in pollen, then in an egg. One copy travels each time; self-pollination does not remove either draw.`;
  if (a.green !== expected.green)
    return `Your contributions are possible. Now use this key: ${c.dominant === 'green' ? 'G makes a mixed pair green; gg is yellow' : 'Y makes a mixed pair yellow; only yy is green'}. Can the available copies make a green seed?`;
  return traceHelp(c);
}
export function traceNeedsHelpAllowed(record: TraceRecord | undefined): boolean {
  if (!record) return false;
  const lastHelp = record.attempts.map(a => a.kind).lastIndexOf('help');
  return lastHelp >= 0 && record.attempts.slice(lastHelp + 1).some(a => a.kind === 'check' && !a.correct);
}
export function traceCaseDone(c: TraceCase, record: TraceRecord | undefined): boolean {
  if (!record?.outcome) return false;
  return record.outcome === 'needs-help' ? traceNeedsHelpAllowed(record) :
    record.attempts.at(-1)?.kind === 'check' && traceCorrect(c, record.attempts.at(-1)!.answers);
}
export function nextTraceCase(s: Session): TraceCase | undefined {
  return traceCases(s).find(c => !traceCaseDone(c, s.debrief?.trace?.[c.id]));
}
export function traceComplete(s: Session): boolean {
  return !!s.debrief?.trace && !nextTraceCase(s);
}
export function recordTraceAttempt(s: Session, id: string, answers: TraceAnswers, kind: 'check' | 'help'): Session {
  const c = nextTraceCase(s);
  if (!s.debrief || s.debrief.complete || c?.id !== id) return s;
  if (kind === 'check' && (!traceOptions(c).includes(answers.pollen) || !traceOptions(c).includes(answers.egg) || !['yes','no'].includes(answers.green))) return s;
  const previous = s.debrief.trace?.[id] ?? { attempts: [] };
  return { ...s, debrief: { ...s.debrief, trace: { ...s.debrief.trace,
    [id]: { attempts: [...previous.attempts, { kind, answers: { ...answers }, correct: kind === 'check' && traceCorrect(c, answers) }] } } } };
}
export function advanceTrace(s: Session, id: string, unresolved = false): Session {
  const c = nextTraceCase(s), record = s.debrief?.trace?.[id];
  if (!s.debrief || s.debrief.complete || c?.id !== id || !record) return s;
  const last = record.attempts.at(-1);
  if (unresolved ? !traceNeedsHelpAllowed(record) : !(last?.kind === 'check' && traceCorrect(c, last.answers))) return s;
  return { ...s, debrief: { ...s.debrief, trace: { ...s.debrief.trace,
    [id]: { ...record, outcome: unresolved ? 'needs-help' : 'resolved' } } } };
}
export function traceReport(s: Session): string[] {
  if (!s.debrief?.trace) return [];
  return ['CONTRIBUTION TRACING · one copy from pollen, one from the egg', ...traceCases(s).flatMap(c => {
    const r = s.debrief!.trace![c.id];
    return [`${c.title}: ${c.pair} self-cross; ${c.dominant} dominant.`,
      ...(r?.attempts ?? []).map((a, i) => `Attempt ${i+1}${a.kind === 'help' ? ' — asked for help / unsure' : ''}: pollen ${a.answers.pollen ? contributionLabel(a.answers.pollen) : '(not chosen)'}; egg ${a.answers.egg ? contributionLabel(a.answers.egg) : '(not chosen)'}; green possible ${a.answers.green || '(not chosen)'}.${a.kind === 'check' ? (a.correct ? ' Fits this model.' : ' Retry needed.') : ''}`),
      `Outcome: ${r?.outcome === 'needs-help' ? 'Still needs help after example and retry' : r?.outcome === 'resolved' ? 'Trace checked' + (r.attempts.some(a => a.kind === 'help') ? ' after help' : '') : 'Not yet recorded'}`];
  })];
}
