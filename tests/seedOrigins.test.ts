import { afterEach, describe, expect, it, vi } from 'vitest';
import { availableSeeds, individualLabel, seedOriginGroup } from '../src/seedOrigins';
import { newSession, makeExperiment, coreSeeds, nextCollectableSeed, harvest } from '../src/state';
import { makeSeed } from '../src/genetics';
function session() { vi.stubGlobal('matchMedia',()=>({matches:false})); return newSession(); }
afterEach(()=>vi.unstubAllGlobals());
function child(id:string,crossId:string) {return makeSeed({id,crossId,origin:crossId,shape:[1,0],color:[1,0]});}
describe('saved-seed identity and provenance, never genotype matching',()=>{
  it('keeps matching-genotype individuals from the same and different crosses separately',()=>{
    const s=session(); const a=child('one','cross-1'),b=child('two','cross-2'),c=child('three','cross-2');
    s.savedSeeds=[a,b,c];
    expect(availableSeeds(s).slice(2).map(p=>p.id)).toEqual(['one','two','three']);
    const e=makeExperiment('cross-2','Cross 2',coreSeeds());e.offspring=[b,c];
    expect(nextCollectableSeed(e,[a,b],'round','yellow')).toBe(c);
  });
  it('groups by original stock or source experiment, including custom descendants',()=>{
    expect(coreSeeds().map(seedOriginGroup)).toEqual(['original','original']);
    for (const [source,group] of [['self-yellow','self'],['self-green','self'],['cross-1','cross-1'],['cross-2','cross-2'],['cross-3','cross-3'],['custom-7','custom'],['explore-4','custom'],['legacy','other']])
      expect(seedOriginGroup(child('separate-'+source,source))).toBe(group);
  });
  it('numbers individuals by their place in the complete harvest, not saved order or genes',()=>{
    const s=session(),e=makeExperiment('cross-2','Cross 2',coreSeeds());
    e.offspring=Array.from({length:15},(_,i)=>child('pea-'+i,'cross-2'));
    s.experiments[e.id]=e;s.savedSeeds=[e.offspring[12],e.offspring[0]];
    expect(individualLabel(e.offspring[12],s)).toBe('cross-2 · seed 13');
    expect(individualLabel(e.offspring[0],s)).toBe('cross-2 · seed 1');
  });
  it('never silently discards a legacy saved individual with unknown provenance',()=>{
    const s=session(),p=child('legacy-individual','unknown');s.savedSeeds=[p,p];
    expect(availableSeeds(s)).toHaveLength(3);
    expect(seedOriginGroup(p)).toBe('other');
    expect(individualLabel(p,s)).toBe('unknown · seed 1');
  });
  it('creates disjoint IDs across batches and crosses and auto-saves actual Cross 1 individuals',()=>{
    let s=session();s.rngSeed=317;
    for(const id of ['self-yellow','cross-1','cross-2']){
      let e=makeExperiment(id,id,coreSeeds());
      s=harvest(s,e,10);e=s.experiments[id];s=harvest(s,e,90);
    }
    const all=Object.values(s.experiments).flatMap(e=>e.offspring);
    expect(new Set(all.map(p=>p.id)).size).toBe(300);
    expect(s.savedSeeds).toHaveLength(2);
    expect(s.savedSeeds.every(p=>p.crossId==='cross-1' && s.experiments['cross-1'].offspring.includes(p))).toBe(true);
    expect(s.experiments['cross-2'].offspring.some(p=>s.savedSeeds.some(saved=>saved.id===p.id))).toBe(false);
  });
});
