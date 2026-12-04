import { describe, expect, it, vi, afterEach } from 'vitest';
import { newSession, getExperiment, harvest, emptyPrediction, reportText, loadSession } from '../src/state';
import { initialDebrief, submitDebrief, debriefComplete, finishDebrief } from '../src/inquiry';
import { advanceTrace, nextTraceCase, traceExpected, recordTraceAttempt, emptyTraceAnswers, traceComplete, traceHelp } from '../src/contributionTrace';
function fixture() {
  vi.stubGlobal('matchMedia', () => ({ matches: false }));
  let s = newSession();
  for (const id of ['self-yellow','self-green','cross-1','cross-2','cross-3']) s = harvest(s,getExperiment(s,id),100);
  const base = { ...emptyPrediction(), shapeDominant:'round', colorDominant:'green', leftShape:'RR',rightShape:'rr',leftColor:'gg',rightColor:'GG' };
  s.debrief = { ...initialDebrief(s), model: base };
  s = submitDebrief(s);
  s.debrief!.model = { ...base,colorDominant:'yellow',leftColor:'Yy',rightColor:'yy' };
  return submitDebrief(s);
}
afterEach(() => vi.unstubAllGlobals());
describe('contribution tracing replaces debrief prose', () => {
  it('requires all checks, records first wrong answers, and preserves them in reload/report', () => {
    let s = fixture();
    const original = structuredClone(s.debrief!.attempts);
    expect(nextTraceCase(s)?.pair).toBe('gg');
    expect(finishDebrief(s)).toBe(s);
    const wrong = { pollen:'Gg', egg:'Gg', green:'yes' };
    s = recordTraceAttempt(s,'earlier',wrong,'check');
    wrong.pollen = 'G';
    expect(s.debrief!.trace!.earlier.attempts[0].answers.pollen).toBe('Gg');
    expect(advanceTrace(s,'earlier')).toBe(s);
    expect(recordTraceAttempt(s,'new-seed',{pollen:'Y',egg:'Y',green:'no'},'check')).toBe(s);
    while(nextTraceCase(s)) {
      const c = nextTraceCase(s)!;
      s = recordTraceAttempt(s,c.id,traceExpected(c),'check');
      s = advanceTrace(s,c.id);
    }
    expect(traceComplete(s)).toBe(true);
    expect(s.debrief!.attempts).toEqual(original);
    s = finishDebrief(s);
    expect(debriefComplete(s)).toBe(true);
    expect(s.debrief!.explanation).toBe('');
    expect(reportText(s)).toContain('pollen G or g (one at a time); egg G or g (one at a time); green possible yes. Retry needed.');
    expect(reportText(s)).toContain('Parent 1: RRgg');
    expect(reportText(s)).toContain('Parent 1: RRYy');
    vi.stubGlobal('localStorage',{getItem:()=>JSON.stringify(s)});
    expect(debriefComplete(loadSession()!)).toBe(true);
    expect(recordTraceAttempt(s,'earlier',emptyTraceAnswers(),'help')).toBe(s);
  });
  it('allows uncertainty after a worked example and retry, never labels it resolved', () => {
    let s = fixture();
    const id = nextTraceCase(s)!.id;
    expect(advanceTrace(s,id,true)).toBe(s);
    s = recordTraceAttempt(s,id,emptyTraceAnswers(),'help');
    expect(advanceTrace(s,id,true)).toBe(s);
    s = recordTraceAttempt(s,id,{pollen:'G',egg:'G',green:'yes'},'check');
    s = advanceTrace(s,id,true);
    expect(s.debrief!.trace![id].outcome).toBe('needs-help');
    while(nextTraceCase(s)) {
      const c=nextTraceCase(s)!;
      s=recordTraceAttempt(s,c.id,traceExpected(c),'check'); s=advanceTrace(s,c.id);
    }
    expect(debriefComplete(finishDebrief(s))).toBe(true);
    expect(reportText(s)).toContain('Still needs help after example and retry');
    expect(reportText(s)).toContain('asked for help / unsure');
  });
  it('distinguishes possible contributions from two copies travelling together and larger samples', () => {
    let s=fixture();
    const old=nextTraceCase(s)!;
    expect(traceExpected(old)).toEqual({pollen:'g',egg:'g',green:'no'});
    s=recordTraceAttempt(s,old.id,traceExpected(old),'check');s=advanceTrace(s,old.id);
    const starter=nextTraceCase(s)!;
    expect(traceExpected(starter)).toEqual({pollen:'Yy',egg:'Yy',green:'yes'});
    s=recordTraceAttempt(s,starter.id,traceExpected(starter),'check');s=advanceTrace(s,starter.id);
    const novel=nextTraceCase(s)!;
    expect(traceExpected(novel)).toEqual({pollen:'Y',egg:'Y',green:'no'});
    expect(traceHelp(novel)).toContain('More offspring cannot create an allele');
  });
  it('keeps previously completed written debriefs valid without treating in-progress prose as completion', () => {
    const s=fixture();
    delete s.debrief!.trace;
    s.debrief!.explanation='Original written explanation preserved.';
    expect(finishDebrief(s)).toBe(s);
    s.debrief!.complete=true;
    expect(debriefComplete(s)).toBe(true);
    expect(reportText(s)).toContain('Original written explanation preserved.');
  });
  it('traces a recorded green key even when the first starter submission is already corrected', () => {
    const s=fixture();
    s.debrief!.attempts=s.debrief!.attempts.slice(1);
    s.experiments['cross-2'].firstPrediction={...emptyPrediction(),colorDominant:'green'};
    expect(nextTraceCase(s)?.id).toBe('earlier');
    expect(nextTraceCase(s)?.context).toContain('recorded Cross 2 key');
    expect(traceExpected(nextTraceCase(s)!)).toEqual({pollen:'g',egg:'g',green:'no'});
  });
  it('does not create an impossible trace from a submitted pair outside its key', () => {
    const s=fixture();
    s.debrief!.attempts[0].model.leftColor='YY'; // G/g key, invalid notation was recorded
    expect(nextTraceCase(s)?.id).toBe('starter');
    expect(s.debrief!.attempts[0].model.leftColor).toBe('YY');
  });
  it('rejects blank or malformed checks without consuming an attempt', () => {
    const s=fixture();
    expect(recordTraceAttempt(s,'earlier',emptyTraceAnswers(),'check')).toBe(s);
    expect(recordTraceAttempt(s,'earlier',{pollen:'GG',egg:'G',green:'maybe'},'check')).toBe(s);
  });
});
