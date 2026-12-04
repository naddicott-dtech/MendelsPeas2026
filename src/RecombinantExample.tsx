import { useEffect, useRef, useState } from "preact/hooks";
import { Pea } from "./Garden";
import { combineGametes, type Gamete } from "./genetics";

export const examplePollen: Gamete = { shape: 1, color: 0, height: 0 };
export const exampleEgg: Gamete = { shape: 0, color: 0, height: 0 };
export const exampleOffspring = combineGametes(examplePollen, exampleEgg, {
  id: "illustrated-recombinant", origin: "Optional illustration, not a collected offspring",
});
const gold = "#f0cc6b", mint = "#397474", ink = "#345643";

/** One chromosome strand/product, not a whole replicated chromosome or meiosis. */
function Strand({ x, upper, lower, top, bottom }: { x: number; upper: string; lower: string; top: string; bottom: string }) {
  return <g>
    <path d={`M${x - 9} 40a9 9 0 0 1 18 0v43h-18Z`} fill={top} />
    <path d={`M${x - 9} 83h18v43a9 9 0 0 1-18 0Z`} fill={bottom} />
    <rect x={x - 9} y="31" width="18" height="104" rx="9" fill="none" stroke={ink} />
    <path d={`M${x - 9} 55h18M${x - 9} 110h18`} stroke={ink} stroke-width="6" />
    <text x={x + 21} y="61">{upper}</text><text x={x + 21} y="116">{lower}</text>
  </g>;
}

export function RecombinantScene({ step, rf = 10 }: { step: number; rf?: number }) {
  if (step === 0) return <>
    <h4>1. An exchange makes a new combination.</h4>
    <p class="small">The F1 starts with <strong>RT / rt</strong>. Expected gametes at <strong>RF {rf}%</strong>:</p>
    <div class="recombinant-possibilities">
      {[
        { letters: "RT", top: gold, bottom: gold, recombinant: false },
        { letters: "Rt", top: gold, bottom: mint, recombinant: true },
        { letters: "rT", top: mint, bottom: gold, recombinant: true },
        { letters: "rt", top: mint, bottom: mint, recombinant: false },
      ].map(g => <div class={`recombinant-possibility ${g.letters === "Rt" ? "followed" : ""}`}>
        <svg viewBox="0 0 100 155" role="img" aria-label={`${g.letters}: ${g.recombinant ? "recombinant" : "original"} shape and height combination`}>
          <ellipse cx="50" cy="80" rx="46" ry="72" fill="#fffdf4" stroke="#8b9e77" />
          <Strand x={34} upper={g.letters[0]} lower={g.letters[1]} top={g.top} bottom={g.bottom} />
        </svg>
        <strong>{g.recombinant ? rf / 2 : (100 - rf) / 2}%</strong>
        <span>{g.recombinant ? "Recombinant" : "Original"}</span>
        {g.letters === "Rt" && <small>↓ Follow this one</small>}
      </div>)}
    </div>
    <p>Crossing over exchanges matching segments between copied chromosomes. An exchange <strong>between R and T</strong> can produce <strong>Rt and rT</strong> without changing either allele.</p>
    <p class="small muted">Shape + height shown; each gamete also has Y or y on a separate chromosome. These are expected shares, not collected offspring.</p>
  </>;
  if (step === 1) return <>
    <h4>2. Follow one gamete carried by pollen.</h4>
    <div class="recombinant-gamete-layout">
      <svg class="recombinant-pollen" viewBox="0 0 235 180" role="img"
        aria-label="One gamete has R and t on a recombinant chromosome, and y on a separate chromosome. One allele of each gene: R, y, t.">
        <ellipse cx="117" cy="89" rx="108" ry="83" fill="#fffdf4" stroke="#8b9e77" stroke-dasharray="4 4" />
        <Strand x={67} upper="R" lower="t" top={gold} bottom={mint} />
        <rect x="147" y="51" width="18" height="64" rx="9" fill={mint} stroke={ink} />
        <path d="M147 83h18" stroke={ink} stroke-width="6" /><text x="177" y="89">y</text>
      </svg>
      <div><strong class="recombinant-letters">R · y · t</strong>
        <p>One allele of <strong>each</strong> gene.</p>
        <p>R and t travel on the same chromosome. This gamete also gets <strong>y</strong> from the separate color pair; Y was possible too.</p>
      </div>
    </div>
  </>;
  return <>
    <h4>3. Add the tester’s egg to make a seed.</h4>
    <div class="recombinant-fertilization">
      <table aria-label="One allele per gene from each gamete becomes two per gene in the seed">
        <thead><tr><th>Gene</th><th>F1 pollen</th><th>Tester egg</th><th>New seed</th></tr></thead>
        <tbody>{[["Shape", "R", "r", "Rr"], ["Color", "y", "y", "yy"], ["Height", "t", "t", "tt"]].map(([trait, a, b, pair]) => <tr>
          <th scope="row">{trait}</th><td><span class="allele-token" style={{ background: a === "R" ? gold : mint, color: a === "R" ? ink : "white" }}>{a}</span></td>
          <td><span class="allele-token" style={{ background: mint, color: "white" }}>{b}</span></td><td><span class="seed-alleles" role="img" aria-label={pair}><span style={{ background: a === "R" ? gold : mint, color: a === "R" ? ink : "white" }}>{a}</span><span style={{ background: mint, color: "white" }}>{b}</span></span></td>
        </tr>)}</tbody>
      </table>
      <div class="recombinant-outcome"><span aria-hidden="true" class="recombinant-result-arrow">→</span><Pea seed={exampleOffspring} size={62} />
        <strong>Round, green seed</strong><span>Grows into a short plant</span><strong class="recombinant-letters">Rr · yy · tt</strong>
      </div>
    </div>
    <p>The tester always adds <strong>r · y · t</strong>. Rr makes the seed round; tt makes the plant short. Count this offspring in <strong>round + short</strong>—one of the two recombinant groups.</p>
  </>;
}

export function RecombinantExample({ rf }: { rf: number }) {
  const [step, setStep] = useState(0);
  const scene = useRef<HTMLDivElement>(null), previousStep = useRef(step);
  useEffect(() => {
    if (previousStep.current !== step) {
      scene.current?.focus({ preventScroll: true });
      scene.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
      previousStep.current = step;
    }
  }, [step]);
  return <details class="recombinant-example" data-testid="recombinant-example">
    <summary>Follow one recombinant gamete into an offspring · optional</summary>
    <nav class="recombinant-steps" aria-label="Follow one recombinant contribution">
      {["Exchange", "Gamete", "Offspring"].map((label, i) => <button type="button" aria-current={step === i ? "step" : undefined}
        onClick={() => setStep(i)}>{i + 1}. {label}</button>)}
    </nav>
    <div class="recombinant-scene" ref={scene} tabIndex={-1}><RecombinantScene step={step} rf={rf} /></div>
    <div class="recombinant-next"><span class="small">Illustration only · adds no offspring to your results.</span>
      {step < 2 && <button type="button" class="button small" onClick={() => setStep(step + 1)}>{step === 0 ? "Follow this gamete →" : "Add the tester’s egg →"}</button>}
    </div>
    <p class="small recombinant-frequency">{rf === 0
      ? "At your 0% RF setting, this recombinant path is not sampled. A setting above 0% makes it possible."
      : `RF ${rf}% counts BOTH recombinant combinations (Rt and rT) together. This example follows just one Rt gamete with y; it is not the outcome of every fertilization.`}</p>
  </details>;
}
