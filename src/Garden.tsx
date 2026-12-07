import { phenotype, type Seed } from "./genetics";
import type { Experiment } from "./state";
import type { ComponentChildren } from "preact";
import { harvestedPods, type GardenAction } from "./gardenActions";

export function Pea({ seed, size = 44 }: { seed: Seed; size?: number }) {
  const p = phenotype(seed);
  return <svg width={size} height={size} viewBox="-24 -22 48 44" role="img" aria-label={`${p.shape} ${p.color} pea`}>
    <SeedShape seed={seed} x={0} y={0} />
  </svg>;
}
function SeedShape({ seed, x, y }: { seed: Seed; x: number; y: number }) {
  const p = phenotype(seed), fill = p.color === "yellow" ? "#f2d66d" : "#89bf67";
  return <g transform={`translate(${x} ${y})`}>
    {p.shape === "round" ? <ellipse rx="17" ry="16" fill={fill} stroke="#284b36" stroke-width="1.7" /> : <>
      <path d="M-15-8Q-12-18-4-15L1-12Q7-19 13-11L11-5Q19-3 15 6L10 8Q9 18 0 14L-5 11Q-15 15-15 5L-12 1Q-20-2-15-8Z"
        fill={fill} stroke="#284b36" stroke-width="1.7" />
      <path d="M-8-8L-3-4L-6 1M8-5L3 0L6 7M-8 7L-3 5" fill="none" stroke="#527044" stroke-width="1.3" stroke-linecap="round" />
    </>}
    <path d="M-10-9Q-5-13 0-12" stroke="#fff" stroke-opacity=".65" stroke-width="2.6" fill="none" stroke-linecap="round" />
  </g>;
}
function Flower({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  // Pea flower: upright banner, two wings and a cupped keel, not a radial daisy.
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M0 5Q-17-2-14-17Q-8-27 0-20Q9-28 15-18Q18-3 0 5Z" fill="#d1b8dc" stroke="#7e5a91" stroke-width="1.2" />
    <path d="M0 5Q-20-12-22-1Q-20 11-3 13M0 5Q20-12 22-1Q20 11 3 13" fill="#b795c7" stroke="#7e5a91" stroke-width="1.2" />
    <path d="M-10 5Q0 0 11 5Q7 21 0 19Q-8 18-10 5Z" fill="#f2e4f2" stroke="#7e5a91" stroke-width="1.2" />
    <path d="M-4 19L0 12L5 19" fill="#739568" />
  </g>;
}
function Pod({ seeds, selected = false }: { seeds: Seed[]; selected?: boolean }) {
  return <g data-testid="attached-pod" data-seed-ids={seeds.map(p => p.id).join(" ")}>
    <path d="M0-7Q-3-3 0 3" fill="none" stroke="#54784f" stroke-width="2" />
    <path class="pod-shell" d="M0 1Q14 7 11 39Q10 68-2 79Q-13 62-11 30Q-10 9 0 1Z"
      fill="#d8d59d" stroke={selected ? "#315b3b" : "#74814f"} stroke-width={selected ? 2 : 1.2} />
    <path d="M-2 8Q-11 34-3 71Q9 55 10 31Q12 13-2 8Z" fill="#f7efca" stroke="#aaa568" stroke-width=".7" />
    {seeds.map((seed,i) => <g transform={`translate(0 ${14+i*12}) scale(.29)`} data-pod-seed={seed.id}><SeedShape seed={seed} x={0} y={0} /></g>)}
    <path d="M1 4Q15 32 0 75" fill="none" stroke="#a59f63" stroke-width="1" />
  </g>;
}
function Plant({ x, grown, short, planted, seed, pods = [], podOffset = 0, harvestKey = 0 }: {
  x:number; seed:Seed; grown:boolean; short:boolean; planted:boolean;
  pods?: Seed[][]; podOffset?:number; harvestKey?:number;
}) {
  const top = short ? 132 : 37;
  return <g data-testid="parent-plant" data-parent-id={seed.id}>
    <ellipse cx={x} cy="338" rx="51" ry="7" fill="#bed5c4" opacity=".45" />
    <path d={`M${x-35} 292L${x-26} 333H${x+26}L${x+35} 292Z`} fill="#b96f4f" stroke="#804d39" stroke-width="2" />
    <rect x={x-39} y="280" width="78" height="16" rx="4" fill="#d58c66" stroke="#804d39" stroke-width="2" />
    <ellipse cx={x} cy="280" rx="35" ry="5" fill="#684e35" />
    {grown ? <g class="plant-grown" style={{transformOrigin:`${x}px 280px`}}>
      <path d={`M${x+9} 280Q${x-10} 170 ${x} ${top}`} fill="none" stroke="#4d7950" stroke-width="3.5" />
      <path d={`M${x} ${top+9}q-15-23-23-12q-7 13 5 15q12-1 8-12M${x} ${top+9}q10-17 20-11q8 7-2 11q-8 3-7-4`} fill="none" stroke="#729669" stroke-width="1.4" />
      {[0,1,2,3,4].map(i => {
        const y=221-i*(short ? 19 : 35)+[0,3,-5,2,5][i], d=i%2 ? -1 : 1;
        const ax=x+(short ? [42,-65,78,-33,50][i] : d*(44+(i%2)*5)), ay=y-12;
        const pod=pods[i];
        return <g>
          <path d={`M${x} ${y}Q${x+d*20} ${y-24} ${ax} ${ay}`} fill="none" stroke="#5a8051" stroke-width="2" />
          <path d={`M${x} ${y+5}Q${x-d*19} ${y-27} ${x-d*36} ${y-17}Q${x-d*38} ${y+2} ${x} ${y+5}M${x-d*13} ${y-1}Q${x-d*23} ${y-40} ${x-d*40} ${y-28}Q${x-d*40} ${y-9} ${x-d*13} ${y-1}`}
            fill={i%2 ? "#719c65" : "#8bae77"} stroke="#547b4e" stroke-width="1" />
          <path d={`M${x} ${y+4}L${x-d*31} ${y-16}`} stroke="#5c8252" fill="none" />
          {pod ? <g key={`${harvestKey}-${i}`}>
            <g class="flower-fade" style={{animationDelay:`${i*110}ms`}}><Flower x={ax} y={ay} scale={.47} /></g>
            <g transform={`translate(${ax} ${ay}) rotate(${[8,-12,17,4,-8][i]}) scale(.8)`}>
              <g class="pod-ripen" style={{animationDelay:`${i*110}ms`}}><Pod seeds={pod} selected={i===0} /></g>
            </g>
            <text class="pod-number" x={ax+d*18} y={ay+17}>{podOffset+i+1}</text>
          </g> : <Flower x={ax} y={ay} scale={.47} />}
        </g>;
      })}
    </g> : <g class={planted ? "seed-planting" : ""} style={{transformOrigin:`${x}px 280px`}}>
      <SeedShape seed={seed} x={x} y={planted ? 274 : 193} />
    </g>}
  </g>;
}
export function PlantPortrait({ seed }: { seed: Seed }) {
  const p = phenotype(seed);
  return <svg class="family-plant" viewBox="0 0 210 350" role="img"
    aria-label={`${p.height} mature pea plant; its seeds are ${p.shape} and ${p.color}`}>
    <Plant x={105} seed={seed} grown short={p.height === "short"} planted />
  </svg>;
}
function SceneTarget({ x, y, width, height, action, onAction }: {
  x:number; y:number; width:number; height:number; action:GardenAction; onAction:()=>void;
}) {
  return <g role="button" tabindex={0} aria-label={action.disabled ? `${action.label}: finish your prediction below first` : action.label}
    aria-disabled={action.disabled} data-testid="scene-action" class={`scene-target ${action.disabled ? "locked" : "available"}`}
    onClick={() => {if(!action.disabled) onAction();}}
    onKeyDown={event => {if(event.key==='Enter' || event.key===' ') {event.preventDefault(); if(!action.disabled && !event.repeat) onAction();}}}>
    <rect x={x} y={y} width={width} height={height} rx="25" fill="transparent" />
  </g>;
}
function UnknownMark({ x, y }: { x: number; y: number }) {
  // Fixed geometry, not a genotype string masked by another layer.
  return (
    <g data-hidden-copy="" transform={"translate(" + x + " " + y + ")"} aria-hidden="true">
      <path
        d="M-4-4C-4-11 5-11 5-5C5-1 0-1 0 3"
        fill="none"
        stroke="#284b36"
        stroke-width="3"
        stroke-linecap="round"
      />
      <circle cy="8" r="1.8" fill="#284b36" />
    </g>
  );
}
function ParentCopies({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 100)`} data-parent-copies="">
      <g class="copy-shuffle">
        <circle r="27" fill="#e3eddf" stroke="#4c775b" />
        <path d="M0-27V27" stroke="#4c775b" />
        <UnknownMark x={-12} y={0} />
        <UnknownMark x={12} y={0} />
      </g>
    </g>
  );
}
function Contribution({ x, kind }: { x: number; kind: string }) {
  return (
    <g transform={`translate(${x} 100)`}>
      <g class={"contribution " + kind}>
        <circle r="16" fill="#e3eddf" stroke="#4c775b" />
        <UnknownMark x={0} y={0} />
      </g>
    </g>
  );
}
function Fertilization({ self }: { self: boolean }) {
  return (
    <g class={"fertilization " + (self ? "self-pollination" : "cross-pollination")}>
      <rect x="65" y="30" width="570" height="270" rx="60"
        fill="#fbfcf8" stroke="#c6daca" stroke-width="2" />
      <text x="350" y="55">Follow one gene: color</text>
      <path
        d={self ? "M350 100Q120 125 333 205M350 100Q580 125 367 205"
          : "M160 100Q210 165 333 205M540 100Q490 165 367 205"}
        fill="none" stroke="#b4c9ba" stroke-width="2" stroke-dasharray="4 5" />
      {(self ? [350] : [160, 540]).map((x) => <ParentCopies x={x} />)}
      {self ? <text x="350" y="145">Same plant · two copies</text> : <>
        <text x="160" y="145">Pollen parent · two copies</text>
        <text x="540" y="145">Egg parent · two copies</text>
      </>}
      <g class="seed-flower"><Flower x={350} y={205} scale={2.1} /></g>
      <g transform="translate(350 205)">
        <g class="developing-seed">
          <path d="M-61-6Q-45-48 10-39Q68-32 65 14Q37 53-26 35Q-61 26-61-6Z"
            fill="#c4d9b6" stroke="#63835b" stroke-width="2" />
          <ellipse rx="39" ry="28" fill="#faf6e9" stroke="#63835b" stroke-width="2" />
        </g>
      </g>
      <Contribution x={self ? 350 : 160} kind="pollen" />
      <Contribution x={self ? 350 : 540} kind="egg" />
      <text x="160" y="214" class="pollen-draw-label">{self ? "1. Pollen: one draw" : "Pollen: one copy"}</text>
      <text x="540" y="214" class="egg-draw-label">{self ? "2. Egg: a fresh draw" : "Egg: one copy"}</text>
      <text x="350" y="278" class="seed-result-label">Two copies in the new seed</text>
    </g>
  );
}
export function Garden({
  experiment: e,
  onSeeCounts,
  replay = 0,
  action, onAction, podPage = 0, onPodPage,
  children, controls,
}: {
  experiment: Experiment;
  onSeeCounts?: () => void;
  replay?: number;
  action?: GardenAction;
  onAction?: () => void;
  podPage?: number;
  onPodPage?: (page:number) => void;
  children?: ComponentChildren;
  controls?: ComponentChildren;
}) {
  const self = e.parents[0].id === e.parents[1].id;
  const grown = ["grown", "fertilized", "harvested"].includes(e.phase);
  const sources = e.parents.map((p) => p.origin);
  const batch = e.lastBatchSize
    ? e.offspring.slice(-e.lastBatchSize)
    : e.offspring;
  const pods = harvestedPods(e);
  const page = Math.min(podPage, Math.max(0, Math.ceil(pods.length/5)-1));
  const shownPods = pods.slice(page*5, page*5+5);
  const receiverX = self ? 460 : 530;
  return (
    <div
      class={`garden-scene phase-${e.phase}${children && !e.linked ? " garden-with-results" : ""}`}
      data-testid="garden-scene"
      data-phase={e.phase}
    >
      <div class="garden-work">
      <div class="source-row" aria-label="Where these parents came from">
        {(self ? [e.parents[0]] : e.parents).map((p, i) => (
          <div class="source">
            <Pea seed={p} size={38} />
            <span>
              <strong>
                {phenotype(p).shape} {phenotype(p).color}{e.linked ? ` · ${phenotype(p).height}` : ""}
              </strong>
              <small>{sources[i]}</small>
            </span>
          </div>
        ))}
      </div>
      <svg
        class="garden-art"
        viewBox="0 0 700 365"
        role="group"
        aria-label={
          self
            ? `One plant from ${sources[0]}, self-pollinated. ${e.phase}.`
            : `Two parent plants: ${sources[0]} and ${sources[1]}. ${e.phase}.`
        }
      >
        <defs>
          <linearGradient id="garden-sky" x2="0" y2="1">
            <stop stop-color="#eef6f1" />
            <stop offset="1" stop-color="#fbfcf8" />
          </linearGradient>
        </defs>
        <rect width="700" height="345" fill="url(#garden-sky)" />
        <path d="M0 308Q170 292 350 306T700 306V345H0Z" fill="#deeadf" />
        <path
          d="M40 283V40Q350-45 660 40V283M350 4V45"
          fill="none"
          stroke="#d0e2d6"
          stroke-width="3"
        />
        {(self ? [e.parents[0]] : e.parents).map((p,i) => <Plant
          x={self ? 460 : i ? 530 : 170} seed={p} grown={grown}
          short={e.linked && phenotype(p).height === "short"} planted={e.phase === "planted"}
          pods={e.phase === "harvested" && (self || i===1) ? shownPods : []}
          podOffset={page*5} harvestKey={e.offspring.length} />)}
        {!self && e.phase !== "fertilized" && <>
          <text x="170" y="357">Pollen parent</text>
          <text x="530" y="357">Egg parent · grows the pods</text>
        </>}
        {e.phase === "harvested" && shownPods.length > 0 && <g class="pod-magnifier" key={`pod-${e.offspring.length}-${page}`}>
          <path d={`M${receiverX+44} 210Q410 190 ${self ? 250 : 420} 165`} fill="none" stroke="#729669" stroke-dasharray="4 4" />
          <rect x={self ? 115 : 285} y="56" width="135" height="242" rx="25" fill="#fffdf2" stroke="#bdcba7" />
          <text x={self ? 182 : 352} y="80">Pod {page*5+1} · opened</text>
          <g transform={`translate(${self ? 182 : 352} 100) scale(1.9)`}><Pod seeds={shownPods[0]} /></g>
          <text x={self ? 182 : 352} y="276">Mature seeds</text>
        </g>}
        {e.phase === "choose" && <text x="350" y="80">Start with your prediction below.</text>}
        {e.phase === "fertilized" && <Fertilization key={replay} self={self} />}
        {e.phase === "harvested" && <g key={`flight-${e.offspring.length}`} aria-hidden="true">
          {batch.slice(0,10).map((seed,i) => <g transform={`translate(${receiverX+(i<5 ? 42 : -49)} ${i<5 ? 248 : 216})`}>
            <g class="seed-to-tray" style={{"--seed-dx":`${350-receiverX-(i<5 ? 42 : -49)}px`, "--seed-dy":`${i<5 ? 117 : 149}px`, animationDelay:`${850+i*40}ms`}}>
              <g transform="scale(.4)"><SeedShape seed={seed} x={0} y={0} /></g>
            </g>
          </g>)}
        </g>}
        {action && onAction && (e.phase === "fertilized"
          ? <SceneTarget x={285} y={168} width={130} height={100} action={action} onAction={onAction} />
          : (self ? [460] : e.phase === "grown" || e.phase === "harvested" ? [530] : [170,530]).map(x =>
            <SceneTarget x={x-85} y={e.phase === "choose" || e.phase === "planted" ? 160 : 32} width={170}
              height={e.phase === "choose" || e.phase === "planted" ? 180 : 306} action={action} onAction={onAction} />))}
      </svg>
      {controls && <div class="garden-controls" data-testid="garden-controls">{controls}</div>}
      {action && onAction && <div class="scene-action-bar">
        {!controls && <strong>{action.label}</strong>}
        <span>{action.disabled ? action.kind === "harvest" ? "Use your results below, then find the next step." : "Finish your prediction below to unlock the seed." : action.kind === "plant" ? "Or click the seed or pot." : action.kind === "grow" ? "Or click the planted pot." : action.kind === "pollinate" ? "Or click a flower on the pod-bearing plant." : e.phase === "fertilized" ? "Or click the new seed in the flower." : "Or click the pod-bearing plant to grow and harvest again."}</span>
      </div>}
      {e.phase === "harvested" && pods.length > 0 && <div class="pod-caption" data-testid="pod-caption">
        <span><strong>From this plant to your tray.</strong> Actual peas from this harvest, shown inside opened pods.</span>
        {pods.length > 5 && <div class="pod-browse">
          <button type="button" disabled={page===0} onClick={() => onPodPage?.(page-1)} aria-label="Previous harvested pods">Previous pods</button>
          <span>Pods {page*5+1}–{Math.min(page*5+5,pods.length)} of {pods.length}{pods.length>5 ? " · grown over time" : ""}</span>
          <button type="button" disabled={(page+1)*5>=pods.length} onClick={() => onPodPage?.(page+1)} aria-label="Next harvested pods">Next pods</button>
        </div>}
        <small>{pods.length <= 5 ? `${pods.length} illustrated pods · ` : ""}Five seeds per illustrated pod; real pods can vary.</small>
      </div>}

      {e.phase === "harvested" && batch.length > 0 && (
        <div
          class="harvest-display"
          data-testid="harvest-display"
          key={e.offspring.length}
        >
          <div class="harvest-heading">
            <strong>{batch.length} offspring collected</strong>
            <span>{e.offspring.length} total in this experiment</span>
          </div>
          <div
            class={"harvest-peas " + (batch.length > 20 ? "many-seeds" : "")}
            aria-label="Actual offspring in this harvest"
          >
            {batch.slice(0, 100).map((p, i) => (
              <span
                class="harvest-pea"
                data-tray-seed={p.id}
                style={{ animationDelay: (1150 + Math.min(i, 15) * 25) + "ms" }}
              >
                <Pea seed={p} size={batch.length > 20 ? 26 : 46} />
              </span>
            ))}
          </div>
          {batch.length > 100 && (
            <p class="small muted">
              Showing the first 100 of {batch.length} actual offspring in this
              batch. The table counts all of them.
            </p>
          )}
          <button
            class="harvest-cue"
            data-testid="see-counts"
            onClick={onSeeCounts}
          >
            <span>These same offspring make up your results.</span>
            <strong>
              See their counts <span aria-hidden="true">↗</span>
            </strong>
          </button>
        </div>
      )}
      </div>
      {children}
      <div
        class="scene-caption"
        aria-live="polite"
        data-testid="phase-description"
      >
        {e.phase === "choose"
          ? e.linked
            ? "Plant the F1 hybrid and recessive tester from the family diagram. Investigate which allele combinations the F1 passes on."
            : "These are the seeds you will plant. Their genetic information stays hidden."
          : e.phase === "planted"
            ? "The selected seed is now growing into a parent plant."
            : e.phase === "grown"
              ? self
                ? "One mature plant. Its pollen will fertilize its own flowers."
                : "Two mature parent plants. Pollen from one will fertilize a flower on the other."
              : e.phase === "fertilized"
                ? self
                  ? "For the color gene, pollen and egg are formed in separate random draws from the same plant’s two copies. Both copies stay available for each draw: the same version can be passed on twice. Their two contributions meet in the flower, where a fertilized ovule develops into a seed."
                  : "For the color gene, pollen contributes one hidden copy and the egg already has one. Inside the flower, a fertilized ovule develops into a seed. The same one-copy-from-each-parent rule applies to each gene."
                : "The harvested peas are the offspring. Planting one makes it a parent in the next cross."}
      </div>
    </div>
  );
}
