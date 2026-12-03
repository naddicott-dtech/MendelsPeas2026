import { useState } from 'preact/hooks';
import { SavedSeedPicker } from './SavedSeedPicker';
import { makeSeed, type Seed } from './genetics';
import { newSession, makeExperiment, coreSeeds } from './state';
import { individualLabel, availableSeeds } from './seedOrigins';

// Synthetic, local-only layout fixture: no lesson/storage data is read or written.
function fixture() {
  const s=newSession();
  const add=(id:string,title:string,appearances:string[])=>{
    const e=makeExperiment(id,title,coreSeeds());
    e.offspring=appearances.map((appearance,i)=>makeSeed({id:`study-${id}-${i+1}`,shape:appearance[0]==='R' ? [1,0]:[0,0],color:appearance[1]==='Y' ? [1,0]:[0,0],origin:title,crossId:id}));
    e.phase='harvested'; s.experiments[id]=e; s.savedSeeds.push(...e.offspring);
  };
  add('self-yellow','Yellow starter self-pollination',['RY','RY','RG']);
  add('self-green','Green starter self-pollination',['WG']);
  add('cross-1','Cross 1',['RY','RG']);
  add('cross-2','Cross 2',['WY','RY','RG','WG','RY']);
  add('cross-3','Cross 3',['RG','WG']);
  add('custom-1','Custom cross 1',['WY','WG']);
  add('custom-2','Custom cross 2',['RY']);
  return s;
}
export function SeedPickerStudy({layout}:{layout:'groups'|'filter'}) {
  const [s,setS]=useState(fixture),[left,setLeft]=useState(''),[right,setRight]=useState(''),[notice,setNotice]=useState('');
  const seeds=availableSeeds(s);
  return <main class="seed-picker-study">
    <p class="eyebrow">Synthetic layout trial · no lesson progress is saved</p>
    <h1>Choose peas for your next cross.</h1>
    <SavedSeedPicker session={s} left={left} right={right} onLeft={setLeft} onRight={setRight} layout={layout}/>
    <button class="button primary" disabled={!left || !right} onClick={()=>setNotice(`Ready: ${individualLabel(seeds.find(p=>p.id===left)!,s)} × ${individualLabel(seeds.find(p=>p.id===right)!,s)}`)}>Use these parents</button>
    <details><summary>Save another pea from a harvest</summary>
      <button class="button" onClick={()=>{
        const e=s.experiments['cross-2'];
        const seed:Seed=makeSeed({id:`study-cross-2-${e.offspring.length+1}`,shape:[1,0],color:[1,0],origin:'Cross 2',crossId:'cross-2'});
        setS({...s,experiments:{...s.experiments,'cross-2':{...e,offspring:[...e.offspring,seed]}},savedSeeds:[...s.savedSeeds,seed]});
        setNotice(`Saved Cross 2 · seed ${e.offspring.length+1}. Your parent choices are unchanged.`);
      }}>Save another round yellow seed from Cross 2</button>
    </details>
    <p role="status">{notice}</p>
  </main>;
}
