import { describe, expect, it, vi } from 'vitest';
import { h } from 'preact';
import { Garden } from '../src/Garden';
import { nextGardenAction, harvestedPods } from '../src/gardenActions';
import { makeExperiment, type Experiment } from '../src/state';
import { makeCoreStarters, makeSeed } from '../src/genetics';

function elements(v:any):any[] {
  if (!v || typeof v !== 'object') return [];
  if (Array.isArray(v)) return v.flatMap(elements);
  if (typeof v.type === 'function') return elements(v.type(v.props));
  return [v, ...elements(v.props?.children)];
}
function experiment(total=0): Experiment {
  return {...makeExperiment('cross-1','Test',makeCoreStarters()), phase:total ? 'harvested' : 'choose',
    offspring: Array.from({length:total},(_,i)=>makeSeed({id:`seed-${i}`,shape:i%2 ? [0,0]:[1,0],color:i%4<2 ? [1,0]:[0,0],origin:'Synthetic harvest',crossId:'cross-1'}))};
}
describe('direct garden actions preserve lesson gates',()=>{
  it('does not plant an incomplete appearance prediction, and accepts an uncertain completed one',()=>{
    const e=experiment();
    expect(nextGardenAction(e).disabled).toBe(true);
    e.prediction.shape='all-round';
    expect(nextGardenAction(e).disabled).toBe(true);
    // The standard appearance options are percent strings.
    e.prediction.shape='100'; e.prediction.color='50';
    expect(nextGardenAction(e)).toMatchObject({disabled:false,phase:'planted'});
    e.linked=true; e.prediction.reason='';
    expect(nextGardenAction(e).disabled).toBe(true);
    e.prediction.reason='I think both traits will mix.';
    expect(nextGardenAction(e).disabled).toBe(false);
  });
  it('does not bypass typed-model readiness through the picture',()=>{
    const e=experiment();e.id='cross-2';
    Object.assign(e.prediction,{shapeDominant:'round',colorDominant:'yellow',leftShape:'R',rightShape:'rr',leftColor:'Yy',rightColor:'yy'});
    expect(nextGardenAction(e).disabled).toBe(true);
    e.prediction.leftShape='Rr';
    expect(nextGardenAction(e).disabled).toBe(false);
  });
  it('keeps the first ten and then required ninety, including after replay',()=>{
    const e=experiment();e.phase='fertilized';
    expect(nextGardenAction(e).count).toBe(10);
    const ten=experiment(10);
    expect(nextGardenAction(ten).count).toBe(90);
    ten.phase='fertilized';
    expect(nextGardenAction(ten).count).toBe(90);
    expect(nextGardenAction(experiment(100)).count).toBe(100);
    ten.linked=true;
    expect(nextGardenAction(ten).count).toBe(500);
  });
  it('stops picture collection at the guided cap, including replay, while allowing larger exploratory samples',()=>{
    expect(nextGardenAction(experiment(290))).toMatchObject({disabled:false,count:10});
    const capped=experiment(300);
    expect(nextGardenAction(capped)).toMatchObject({disabled:true,count:0});
    capped.phase='fertilized';
    expect(nextGardenAction(capped).disabled).toBe(true);
    capped.id='custom-1';
    expect(nextGardenAction(capped)).toMatchObject({disabled:false,count:100});
    capped.id='honors-observe'; capped.linked=true;
    expect(nextGardenAction(capped)).toMatchObject({disabled:false,count:500});
  });
  it('clamps direct plant harvests at the exploration boundary, including replay',()=>{
    const e=experiment(9995); e.id='custom-1';
    expect(nextGardenAction(e)).toMatchObject({disabled:false,count:5});
    e.offspring.push(...e.offspring.slice(0,5));
    expect(nextGardenAction(e)).toMatchObject({disabled:true,count:0});
    e.phase='fertilized';
    expect(nextGardenAction(e).disabled).toBe(true);
  });
  it('supports keyboard activation without repeat or disabled-target bypass',()=>{
    const e=experiment(), onAction=vi.fn();
    const scene=(disabled:boolean)=>elements(h(Garden,{experiment:e,action:{kind:'plant',label:'Plant',disabled},onAction})).find(n=>n.props['data-testid']==='scene-action');
    const preventDefault=vi.fn();
    scene(true).props.onClick();
    scene(true).props.onKeyDown({key:'Enter',preventDefault});
    expect(onAction).not.toHaveBeenCalled();
    const target=scene(false);
    expect(target.props.tabindex).toBe(0);
    target.props.onKeyDown({key:' ',repeat:false,preventDefault});
    target.props.onKeyDown({key:'Enter',repeat:true,preventDefault});
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(preventDefault).toHaveBeenCalledTimes(3);
  });
});
describe('the attached pods and tray share actual offspring',()=>{
  it('groups only the latest batch, preserving every individual and original order',()=>{
    const e=experiment(100);e.lastBatchSize=90;
    const pods=harvestedPods(e);
    expect(pods).toHaveLength(18);
    expect(pods.flat()).toEqual(e.offspring.slice(10));
    expect(pods.flat()[0]).toBe(e.offspring[10]);
  });
  it('shows pods on the egg parent only, with the same seeds represented in the tray',()=>{
    const e=experiment(10); e.lastBatchSize=10;
    const nodes=elements(h(Garden,{experiment:e}));
    const plants=nodes.filter(n=>n.props['data-testid']==='parent-plant');
    expect(elements(plants[0]).filter(n=>n.props['data-testid']==='attached-pod')).toHaveLength(0);
    const attached=elements(plants[1]).filter(n=>n.props['data-pod-seed']);
    expect(attached.map(n=>n.props['data-pod-seed'])).toEqual(e.offspring.map(p=>p.id));
    expect(nodes.filter(n=>n.props['data-tray-seed']).map(n=>n.props['data-tray-seed'])).toEqual(e.offspring.map(p=>p.id));
  });
  it('shows more pods after the larger harvest and browses the remaining actual batch',()=>{
    const e=experiment(100); e.lastBatchSize=90;
    const nodes=elements(h(Garden,{experiment:e,podPage:3}));
    const plant=nodes.filter(n=>n.props['data-testid']==='parent-plant')[1];
    expect(elements(plant).filter(n=>n.props['data-testid']==='attached-pod')).toHaveLength(3);
    expect(elements(plant).filter(n=>n.props['data-pod-seed']).map(n=>n.props['data-pod-seed'])).toEqual(e.offspring.slice(85).map(p=>p.id));
    const first=elements(h(Garden,{experiment:e})).filter(n=>n.props['data-testid']==='parent-plant')[1];
    expect(elements(first).filter(n=>n.props['data-testid']==='attached-pod')).toHaveLength(5);
  });
  it('self-pollination keeps one parent, without changing its identity',()=>{
    const e=experiment(10); e.parents=[e.parents[0],e.parents[0]];
    const plants=elements(h(Garden,{experiment:e})).filter(n=>n.props['data-testid']==='parent-plant');
    expect(plants).toHaveLength(1);
    expect(plants[0].props['data-parent-id']).toBe(e.parents[0].id);
    expect(elements(plants[0]).filter(n=>n.props['data-pod-seed'])).toHaveLength(10);
  });
});
