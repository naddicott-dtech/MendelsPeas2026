import { afterEach, describe, expect, it, vi } from "vitest";
import { customOutcome, customReportChoice, matchingEarlierCross } from "../src/customInquiry";
import { coreSeeds, getExperiment, harvest, makeExperiment, newSession, reportText, type Experiment } from "../src/state";
import { makeSeed } from "../src/genetics";
function baseline() {
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  let s = newSession();
  for (const id of ["self-yellow", "self-green", "cross-1", "cross-2", "cross-3"]) s = harvest(s, getExperiment(s, id), 100);
  return s;
}
afterEach(() => vi.unstubAllGlobals());
function wrinkledYellowCross(id = "custom-2") {
  return makeExperiment(id, "Wrinkled-yellow attempt", [
    makeSeed({id:"wy",shape:[0,0],color:[1,0]}),
    makeSeed({id:"rg",shape:[1,0],color:[0,0]}),
  ]);
}
function document(e: Experiment) { return { ...e, note: "I tried these parents and compared their offspring." }; }
describe("time-bounded custom investigation", () => {
  it("allows a documented repeat to reach the report without claiming a new pattern", () => {
    let s = baseline();
    const e = document(makeExperiment("custom-1", "Repeated original cross", coreSeeds()));
    s = harvest(s, e, 100);
    expect(customReportChoice(s)).toEqual({experimentId:e.id,outcome:"repeat"});
    expect(matchingEarlierCross(e,s)?.id).toBe("cross-1");
    const p = s.experiments[e.id].prediction;
    s = { ...s, customReportChoice: customReportChoice(s) };
    expect(reportText(s)).toContain("Continued with a repeated pattern; a new offspring pattern was not demonstrated.");
    expect(s.experiments[e.id].prediction).toBe(p);
    expect(JSON.parse(JSON.stringify(s)).customReportChoice).toEqual(s.customReportChoice);
  });
  it("accepts a wrinkled-yellow parent even when its expected distribution matches Cross2", () => {
    let s = baseline();
    s = harvest(s, document(makeExperiment("custom-1", "First try", coreSeeds())), 100);
    const e = document(wrinkledYellowCross());
    expect(matchingEarlierCross(e,s)?.id).toBe("cross-2");
    s = harvest(s, e, 100);
    expect(customReportChoice(s)).toEqual({experimentId:e.id,outcome:"wrinkled-yellow"});
    s = {...s, customReportChoice:customReportChoice(s)};
    expect(reportText(s)).toContain("Wrinkled-yellow exploration accepted; a new offspring pattern was not demonstrated.");
    // The parent criterion also works if chosen on the first try; no artificial retry requirement.
    expect(customOutcome(wrinkledYellowCross("custom-1"),baseline())).toBe("wrinkled-yellow");
  });
  it("does not mistake sampling luck or a second ordinary repeat for novelty", () => {
    let s = baseline();
    const e = document(makeExperiment("custom-2", "Another repeat", coreSeeds()));
    s = harvest(s,e,300);
    expect(customOutcome({...s.experiments[e.id],offspring:s.experiments[e.id].offspring.slice(0,100)},s)).toBe("repeat");
    expect(customReportChoice(s)?.outcome).toBe("repeat");
  });
  it("still needs100 offspring and an explanation; optional garden work cannot substitute", () => {
    let s = baseline();
    const e = wrinkledYellowCross();
    s = harvest(s,document(e),99);
    expect(customReportChoice(s)).toBeUndefined();
    s = harvest(s,{...s.experiments[e.id],note:""},1);
    expect(customReportChoice(s)).toBeUndefined();
    s = harvest(s,document({...e,id:"explore-1"}),100);
    expect(customReportChoice(s)).toBeUndefined();
  });
  it("distinguishes75/25 color alone from the genuinely new all-yellow target", () => {
    const s=baseline(), [yellow]=coreSeeds();
    expect(customOutcome(makeExperiment("custom-1","Yellow starter again",[yellow,yellow]),s)).toBe("repeat");
    const pureYellow=makeSeed({id:"pure-yellow",shape:[1,1],color:[1,1]});
    expect(customOutcome(makeExperiment("custom-2","All yellow",[pureYellow,pureYellow]),s)).toBe("new-pattern");
  });
  it("does not show the first try's continuation warning while the current try still needs explanation", () => {
    let s = baseline();
    s = harvest(s,document(makeExperiment("custom-1","First repeat",coreSeeds())),100);
    s = harvest(s,wrinkledYellowCross(),100);
    expect(customReportChoice(s)?.outcome).toBe("repeat");
    expect(customReportChoice(s,"custom-2")).toBeUndefined();
    s = {...s, experiments:{...s.experiments,"custom-2":document(s.experiments["custom-2"])}};
    expect(customReportChoice(s,"custom-2")?.outcome).toBe("wrinkled-yellow");
  });
  it("prefers a demonstrated new pattern when several attempts are documented", () => {
    let s = baseline();
    s = harvest(s,document(wrinkledYellowCross()),100);
    const hybrid = makeSeed({id:"hybrid",shape:[1,0],color:[1,0]});
    const novel = document(makeExperiment("custom-3","Hybrid self-cross",[hybrid,hybrid]));
    s = harvest(s,novel,100);
    expect(customReportChoice(s)).toEqual({experimentId:novel.id,outcome:"new-pattern"});
  });
});
