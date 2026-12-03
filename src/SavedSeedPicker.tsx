import { useState } from 'preact/hooks';
import { phenotype } from './genetics';
import type { Session } from './state';
import { Pea } from './Garden';
import { availableSeeds, individualLabel, originGroups, seedOriginGroup } from './seedOrigins';

export function SavedSeedPicker({session:s, left='', right='', onLeft=()=>{}, onRight=()=>{}, layout='filter', readOnly=false, initialOrigin='original'}:{
  session:Session; left?:string; right?:string; onLeft?:(id:string)=>void; onRight?:(id:string)=>void;
  readOnly?:boolean; initialOrigin?:string;
  layout?:'groups'|'filter';
}) {
  const [filter,setFilter]=useState(initialOrigin);
  const seeds=availableSeeds(s);
  const groups:readonly (readonly [string,string])[] = seeds.some(p=>seedOriginGroup(p)==='other') ? [...originGroups,['other','Other saved seeds']] : originGroups;
  const rows=(group:string)=>seeds.map((seed,i)=>({seed,i})).filter(({seed})=>seedOriginGroup(seed)===group).map(({seed,i})=>{
    const appearance=phenotype(seed), label=individualLabel(seed,s);
    return <div class="saved-seed-row" key={seed.id} data-testid="saved-seed-row">
      <Pea seed={seed} size={32}/>
      <div><strong>{appearance.shape} {appearance.color}</strong><small>{label}</small></div>
      {!readOnly && <div class="seed-assignments">
        <button type="button" data-testid={`choose-left-${i}`} aria-pressed={left===seed.id}
          aria-label={`Use ${appearance.shape} ${appearance.color}, ${label}, as first parent`} onClick={()=>onLeft(seed.id)}>{left===seed.id ? '✓ First parent' : 'First parent'}</button>
        <button type="button" data-testid={`choose-right-${i}`} aria-pressed={right===seed.id}
          aria-label={`Use ${appearance.shape} ${appearance.color}, ${label}, as other parent`} onClick={()=>onRight(seed.id)}>{right===seed.id ? '✓ Other parent' : 'Other parent'}</button>
      </div>}
    </div>;
  });
  return <section class="saved-seed-picker" aria-label={readOnly ? "Saved seeds by origin" : "Choose saved seeds by origin"}>
    {!readOnly && <div class="chosen-parents" data-testid="chosen-parents">
      {[left,right].map((id,i)=>{
        const seed=seeds.find(p=>p.id===id);
        return <div><span class="small">{i ? 'Other parent' : 'First parent'}</span>{seed ? <><div class="chosen-pea"><Pea seed={seed} size={32}/><strong>{phenotype(seed).shape} {phenotype(seed).color}</strong></div><small>{individualLabel(seed,s)}</small></> : <strong>Choose a seed below</strong>}</div>;
      })}
    </div>}
    {!readOnly && <div class="self-choice">
      <button type="button" disabled={!left} onClick={()=>onRight(left)}>Use the first seed for both</button>
      {left && left===right && <span>Same individual · self-pollination</span>}
    </div>}
    {layout==='groups' ? <div class="seed-origin-groups">{groups.map(([id,label])=>{
      const count=seeds.filter(p=>seedOriginGroup(p)===id).length;
      return <details class="seed-origin-group" key={id} open={id==='original'} data-testid={`seed-origin-${id}`}>
        <summary>{label}<span>{count}</span></summary>
        {count ? rows(id) : <p class="small">No seeds saved from here yet.</p>}
      </details>;
    })}</div> : <>
      <label class="field" for={readOnly ? "tray-saved-origin" : "saved-origin"}><span>Show seeds from</span><select id={readOnly ? "tray-saved-origin" : "saved-origin"} value={filter} onChange={ev=>setFilter(ev.currentTarget.value)}>{groups.map(([id,label])=><option value={id}>{label} ({seeds.filter(p=>seedOriginGroup(p)===id).length})</option>)}</select></label>
      <div class="seed-origin-filter">{rows(filter).length ? rows(filter) : <p>No seeds saved from here yet.</p>}</div>
    </>}
    <p class="small muted">Seed numbers identify individuals within a harvest. Appearance does not tell you whether their hidden genes match.</p>
  </section>;
}
