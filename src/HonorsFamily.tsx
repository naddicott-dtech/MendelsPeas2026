import { useEffect, useRef, useState } from "preact/hooks";
import { makeHonorsFounders, phenotype, type Seed } from "./genetics";
import { honorsSeeds } from "./state";
import { Pea, PlantPortrait } from "./Garden";

const traits = ["Shape", "Color", "Height"];

function Copies({ seed }: { seed: Seed }) {
  const pairs = [seed.shape, seed.color, seed.height];
  return <div class="family-copies" aria-label="Three separate allele pairs">
    {pairs.map((pair, i) => {
      const letter = ["R", "Y", "T"][i];
      const a = pair[0] ? letter : letter.toLowerCase();
      const b = pair[1] ? letter : letter.toLowerCase();
      return <div><small>{traits[i]}</small>
        <svg viewBox="0 0 74 64" role="img" aria-label={`${traits[i]}: ${a} and ${b}`}>
          <circle cx="37" cy="32" r="29" fill="#edf2e2" stroke="#61815b" />
          <path d="M37 3V61" stroke="#61815b" />
          <text x="22" y="40">{a}</text><text x="52" y="40">{b}</text>
        </svg>
      </div>;
    })}
  </div>;
}

function Parent({ seed, title, caption }: { seed: Seed; title: string; caption: string }) {
  const p = phenotype(seed);
  return <article class="family-parent">
    <h4>{title}</h4>
    <div class="family-appearance"><PlantPortrait seed={seed} /><Pea seed={seed} size={54} /></div>
    <strong>{p.shape} · {p.color} · {p.height}</strong>
    <Copies seed={seed} />
    <p>{caption}</p>
  </article>;
}

/** Allele pairs are shown separately, never arranged as a chromosome map. */
export function HonorsFamily({ ready, onReady }: { ready: boolean; onReady: () => void }) {
  const [step, setStep] = useState(ready ? 2 : 0);
  const diagram = useRef<HTMLDetailsElement>(null);
  const currentStep = useRef<HTMLDivElement>(null);
  const previousStep = useRef(step);
  useEffect(() => {
    if (step !== previousStep.current) {
      currentStep.current?.focus({ preventScroll: true });
      currentStep.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
    previousStep.current = step;
  }, [step]);
  const [first, second] = makeHonorsFounders();
  const [hybrid, tester] = honorsSeeds();
  const labels = ["P: founders", "F1: their child", "Test cross"];
  return <details ref={diagram} class="honors-family" open={!ready} data-testid="honors-family">
    <summary>{ready ? "Revisit the honors family: founders → F1 → test cross" : "Meet the honors family"}</summary>
    <p>A separate family for this investigation. Your original garden stays unchanged.</p>
    <nav class="family-steps" aria-label="Follow the honors family">
      {labels.map((label, i) => <button type="button" aria-current={step === i ? "step" : undefined}
        disabled={!ready && i > step} onClick={() => setStep(i)}>{i + 1}. {label}</button>)}
    </nav>
    <div class="family-step" key={step} ref={currentStep} tabIndex={-1} aria-live="polite">
      {step === 0 && <>
        <h3>Start with two true-breeding parents.</h3>
        <p><strong>P</strong> means the parent generation. Each has two matching copies of every gene shown.</p>
        <div class="family-cross">
          <Parent seed={first} title="True-breeding founder" caption="Pollen can supply R, Y and T: one copy of each gene." />
          <span class="family-cross-symbol" aria-label="crossed with">×</span>
          <Parent seed={second} title="True-breeding founder" caption="An egg can supply r, y and t: one copy of each gene." />
        </div>
        <p class="small muted">Plants are shown at the same age and scale. Height: T = tall, t = short.</p>
      </>}
      {step === 1 && <>
        <h3>One contribution from each founder makes their F1 child.</h3>
        <div class="family-contributions">
          <div><Pea seed={first} /><strong>Round yellow tall founder</strong><span>Pollen: R · Y · T</span><span aria-hidden="true">↘</span></div>
          <div><Pea seed={second} /><strong>Wrinkled green short founder</strong><span>Egg: r · y · t</span><span aria-hidden="true">↙</span></div>
        </div>
        <div class="family-child"><Parent seed={hybrid} title="F1 · first-generation child"
          caption="Two different versions of each of three genes: a trihybrid. One copy in each pair came from each founder." /></div>
        <p>The seed grows into a round yellow tall plant. Its allele pairs stay <strong>Rr · Yy · Tt</strong>.</p>
      </>}
      {step === 2 && <>
        <h3>Now that same F1 child becomes a parent.</h3>
        <div class="family-cross">
          <Parent seed={hybrid} title="Same F1 · now a parent" caption="Rr · Yy · Tt — the child you just followed." />
          <span class="family-cross-symbol" aria-label="crossed with">×</span>
          <Parent seed={tester} title="Tester · from the recessive founder" caption="rr · yy · tt — two recessive copies of every gene (homozygous recessive)." />
        </div>
        <div class="family-descendants"><span aria-hidden="true">↓</span><strong>Test-cross offspring</strong><span aria-label="Offspring appearances to investigate">? &nbsp; ? &nbsp; ? &nbsp; ?</span></div>
        <p>The tester can contribute only <strong>r · y · t</strong>. Predict, then collect offspring to investigate which versions the F1 passes together.</p>
      </>}
    </div>
    <div class="family-actions">
      {step > 0 && <button class="text-button" onClick={() => setStep(step - 1)}>Previous family step</button>}
      {step < 2
        ? <button class="button primary" onClick={() => setStep(step + 1)}>{step === 0 ? "Follow their F1 child →" : "Use this F1 in a test cross →"}</button>
        : <button class="button primary" onClick={() => {
          if (diagram.current) diagram.current.open = false;
          onReady();
        }}>{ready ? "Return to the test cross" : "Predict this test cross"}</button>}
    </div>
  </details>;
}
