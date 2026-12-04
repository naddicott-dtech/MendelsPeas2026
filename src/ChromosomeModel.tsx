import { RecombinantExample } from "./RecombinantExample";

export function linkageBandGap(rf: number): number {
  // A readable visual cue, not a conversion from RF to base pairs or map units.
  return 48 + 96 * Math.max(0, Math.min(50, rf)) / 50;
}

export function ChromosomeModel({ rf = 10 }: { rf?: number }) {
  const top = 66, bottom = top + linkageBandGap(rf);
  const homolog = (x: number, fromFirst: boolean) => <rect x={x - 13} y="34" width="26" height="210" rx="13"
    fill={fromFirst ? "#f0cc6b" : "#397474"} stroke="#4b6856" stroke-width="1.5" />;
  const band = (x: number, y: number, letter: string) => <g>
    <rect x={x - 13} y={y - 5} width="26" height="10" rx="2" fill="#3e6752" />
    <text x={x + 28} y={y + 6} class="chromosome-allele">{letter}</text>
  </g>;
  return <figure class="chromosome-model" data-testid="chromosome-model">
    <figcaption><strong>Inside the F1 trihybrid: RrYyTt</strong><span>Same hybrid used in the test cross · RF setting {rf}%</span></figcaption>
    <div class="chromosome-views">
      <div><h4>Color · one chromosome pair</h4>
        <svg viewBox="0 0 240 265" role="img" aria-label="Color: Y is on one homolog and y is on the other, at the same gene position.">
          {homolog(65, true)}{homolog(155, false)}
          {band(65, 138, "Y")}{band(155, 138, "y")}
        </svg>
      </div>
      <div><h4>Shape + height · another pair</h4>
        <svg viewBox="0 0 240 265" role="img" aria-label={`Linked shape and height: R and T on one homolog; r and t on the other. RF ${rf}%. The highlighted interval is between the two genes; a crossover here can change their pairing. Band spacing is schematic.`}>
          <rect x="38" y={top} width="157" height={bottom - top} fill="#d9e3ca" opacity=".7" />
          <path d={`M38 ${top}H195M38 ${bottom}H195`} stroke="#82966e" stroke-dasharray="3 3" />
          {homolog(65, true)}{homolog(155, false)}
          {band(65, top, "R")}{band(155, top, "r")}
          {band(65, bottom, "T")}{band(155, bottom, "t")}
          <path d={`M24 ${top}H34M24 ${top}V${bottom}M24 ${bottom}H34`} fill="none" stroke="#6d8059" stroke-width="2" />
        </svg>
        <p class="small chromosome-interval-note">A crossover <strong>between these bands</strong> can change the R–T combination. Outside this interval, their pairing stays together.</p>
      </div>
    </div>
    <p class="chromosome-origin-key"><span><i class="founder-first" />From the round yellow tall founder</span><span><i class="founder-second" />From the wrinkled green short founder</span></p>
    <p>Each pair has one chromosome from each founder. <strong>R and T share a chromosome; r and t share its partner.</strong> Y/y is on a separate pair.</p>
    <p class="small muted">Only these two pairs are shown. Band spacing is schematic, not a measured chromosome map. Higher RF spreads the R–T bands farther apart here; 50% does not prove that genes are on different chromosomes.</p>
    <RecombinantExample rf={rf} />
  </figure>;
}
