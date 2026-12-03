import { phenotype, type Seed } from "./genetics";
import type { Experiment } from "./state";
import type { ComponentChildren } from "preact";

export function Pea({ seed, size = 44 }: { seed: Seed; size?: number }) {
  const p = phenotype(seed);
  return (
    <svg
      width={size}
      height={size}
      viewBox="-34 -30 68 60"
      role="img"
      aria-label={`${p.shape} ${p.color} pea`}
    >
      {p.shape === "round" ? (
        <ellipse
          cx="0"
          cy="0"
          rx="26"
          ry="21"
          fill={p.color === "yellow" ? "#f2d66d" : "#89bf67"}
          stroke="#284b36"
          stroke-width="2.4"
        />
      ) : (
        <path
          d="M-25-6Q-31-18-18-18Q-10-27-1-19Q10-27 17-18Q30-18 26-5Q34 4 24 12Q24 25 10 20Q0 28-10 20Q-24 24-24 12Q-34 4-25-6Z"
          fill={p.color === "yellow" ? "#f2d66d" : "#89bf67"}
          stroke="#284b36"
          stroke-width="2.4"
        />
      )}
      <path
        d="M-14-9Q-8-15 1-14"
        stroke="#fff"
        stroke-opacity=".65"
        stroke-width="4"
        fill="none"
        stroke-linecap="round"
      />
    </svg>
  );
}
function SeedShape({ seed, x, y }: { seed: Seed; x: number; y: number }) {
  const p = phenotype(seed);
  return (
    <g transform={`translate(${x} ${y})`}>
      {p.shape === "round" ? (
        <ellipse
          rx="18"
          ry="14"
          fill={p.color === "yellow" ? "#f2d66d" : "#89bf67"}
          stroke="#284b36"
          stroke-width="2"
        />
      ) : (
        <path
          d="M-17-5Q-23-12-12-13Q-7-20 0-14Q8-19 13-12Q22-12 18-3Q25 6 16 9Q14 19 5 14Q-5 20-10 13Q-22 17-19 6Q-26 0-17-5Z"
          fill={p.color === "yellow" ? "#f2d66d" : "#89bf67"}
          stroke="#284b36"
          stroke-width="2"
        />
      )}
    </g>
  );
}
function Flower({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          transform={`rotate(${a})`}
          cy="-10"
          rx="8"
          ry="13"
          fill="#bb9ecb"
          stroke="#7e5a91"
          stroke-width="1"
        />
      ))}
      <circle r="5.5" fill="#edcc65" />
    </g>
  );
}
function Plant({
  x,
  seed,
  grown,
  short,
  planted,
  pods,
}: {
  x: number;
  seed: Seed;
  grown: boolean;
  short: boolean;
  planted: boolean;
  pods: boolean;
}) {
  const top = short ? 160 : 90;
  return (
    <g>
      <ellipse cx={x} cy="324" rx="62" ry="9" fill="#bed5c4" opacity=".45" />
      <path
        d={`M${x - 42} 270L${x - 31} 321H${x + 31}L${x + 42} 270Z`}
        fill="#b96f4f"
        stroke="#804d39"
        stroke-width="2"
      />
      <rect
        x={x - 46}
        y="259"
        width="92"
        height="18"
        rx="5"
        fill="#d58c66"
        stroke="#804d39"
        stroke-width="2"
      />
      <ellipse cx={x} cy="260" rx="42" ry="7" fill="#684e35" />
      {grown ? (
        <g class="plant-grown" style={{ transformOrigin: `${x}px 260px` }}>
          <path
            d={`M${x} 263Q${x - 7} 185 ${x} ${top}`}
            stroke="#426e48"
            stroke-width="7"
            fill="none"
            stroke-linecap="round"
          />
          {[0.27, 0.55, 0.8].map((fraction, i) => {
            const y = 260 - (260 - top) * fraction,
              d = i % 2 ? -1 : 1;
            return (
              <g>
                <path
                  d={`M${x} ${y}Q${x + d * 25} ${y - 34} ${x + d * 55} ${y - 30}Q${x + d * 45} ${y + 1} ${x} ${y}`}
                  fill={i % 2 ? "#538d58" : "#6ba767"}
                  stroke="#426e48"
                  stroke-width="1.5"
                />
                <path
                  d={`M${x} ${y}L${x + d * 42} ${y - 25}`}
                  stroke="#426e48"
                  stroke-width="1.5"
                />
              </g>
            );
          })}
          <Flower x={x} y={top} />
          <Flower x={x + 32} y={top + 36} scale={0.7} />
          {pods && (
            <g>
              <path
                d={`M${x + 7} ${top + 65}Q${x + 59} ${top + 67} ${x + 55} ${top + 100}Q${x + 20} ${top + 103} ${x + 7} ${top + 65}`}
                fill="#8ebe72"
                stroke="#426e48"
                stroke-width="2"
              />
              {[0, 1, 2].map((i) => (
                <circle
                  cx={x + 21 + i * 11}
                  cy={top + 77 + i * 6}
                  r="5"
                  fill="#cee4a7"
                />
              ))}
            </g>
          )}
        </g>
      ) : (
        <g
          class={planted ? "seed-planting" : ""}
          style={{ transformOrigin: `${x}px 260px` }}
        >
          <SeedShape seed={seed} x={x} y={planted ? 251 : 155} />
        </g>
      )}
    </g>
  );
}
function UnknownMark({ x, y }: { x: number; y: number }) {
  // Fixed geometry, not a genotype string masked by another layer.
  return (
    <g transform={"translate(" + x + " " + y + ")"} aria-hidden="true">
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
function Contribution({
  x,
  three = false,
  kind,
}: {
  x: number;
  three?: boolean;
  kind: string;
}) {
  return (
    <g class={"contribution " + kind}>
      <circle cx={x} cy="112" r="26" fill="#e3eddf" stroke="#4c775b" />
      {three ? (
        <>
          <path
            d={
              "M" +
              x +
              " 86V112L" +
              (x - 22.5) +
              " 125M" +
              x +
              " 112L" +
              (x + 22.5) +
              " 125"
            }
            fill="none"
            stroke="#4c775b"
          />
          <UnknownMark x={x - 12} y={101} />
          <UnknownMark x={x + 12} y={101} />
          <UnknownMark x={x} y={124} />
        </>
      ) : (
        <>
          <path d={"M" + x + " 86V138"} stroke="#4c775b" />
          <UnknownMark x={x - 12} y={112} />
          <UnknownMark x={x + 12} y={112} />
        </>
      )}
    </g>
  );
}
export function Garden({
  experiment: e,
  onSeeCounts,
  children,
}: {
  experiment: Experiment;
  onSeeCounts?: () => void;
  children?: ComponentChildren;
}) {
  const self = e.parents[0].id === e.parents[1].id;
  const grown = ["grown", "fertilized", "harvested"].includes(e.phase);
  const sources = e.parents.map((p) => p.origin);
  const batch = e.lastBatchSize
    ? e.offspring.slice(-e.lastBatchSize)
    : e.offspring;
  return (
    <div
      class={`garden-scene phase-${e.phase}`}
      data-testid="garden-scene"
      data-phase={e.phase}
    >
      <div class="source-row" aria-label="Where these parents came from">
        {(self ? [e.parents[0]] : e.parents).map((p, i) => (
          <div class="source">
            <Pea seed={p} size={38} />
            <span>
              <strong>
                {phenotype(p).shape} {phenotype(p).color}
              </strong>
              <small>{sources[i]}</small>
            </span>
          </div>
        ))}
      </div>
      <svg
        class="garden-art"
        viewBox="0 0 700 345"
        role="img"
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
        {self ? (
          <Plant
            x={350}
            seed={e.parents[0]}
            grown={grown}
            short={e.linked && phenotype(e.parents[0]).height === "short"}
            planted={e.phase === "planted"}
            pods={e.phase === "harvested"}
          />
        ) : (
          e.parents.map((p, i) => (
            <Plant
              x={i ? 500 : 200}
              seed={p}
              grown={grown}
              short={e.linked && phenotype(p).height === "short"}
              planted={e.phase === "planted"}
              pods={e.phase === "harvested"}
            />
          ))
        )}
        {e.phase === "choose" && (
          <g
            stroke="#96b3a0"
            stroke-width="1.5"
            fill="none"
            stroke-dasharray="4 5"
          >
            {(self ? [350] : [200, 500]).map((x) => (
              <path d={`M${x} 54V125M${x - 5} 118L${x} 126L${x + 5} 118`} />
            ))}
          </g>
        )}
        {e.phase === "fertilized" && (
          <g class="fertilization">
            <rect
              x="65"
              y="30"
              width="570"
              height="225"
              rx="100"
              fill="#fbfcf8"
              stroke="#c6daca"
              stroke-width="2"
            />
            <Flower x={350} y={121} scale={2.3} />
            <path
              d="M142 120Q220 80 335 145M558 120Q480 80 365 145"
              fill="none"
              stroke="#7b9f86"
              stroke-width="2"
            />
            <Contribution x={160} kind="pollen" three={e.linked} />
            <Contribution x={540} kind="egg" three={e.linked} />
            <text x="160" y="184">
              Pollen contribution
            </text>
            <text x="540" y="184">
              Egg contribution
            </text>
            <text x="350" y="224">
              A new seed receives information from both.
            </text>
          </g>
        )}
      </svg>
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
                style={{ animationDelay: Math.min(i, 15) * 25 + "ms" }}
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
            <span>These peas are your data.</span>
            <strong>
              See their counts below <span aria-hidden="true">↓</span>
            </strong>
          </button>
        </div>
      )}
      {children}
      <div
        class="scene-caption"
        aria-live="polite"
        data-testid="phase-description"
      >
        {e.phase === "choose"
          ? "These are the seeds you will plant. Their genetic information stays hidden."
          : e.phase === "planted"
            ? "The selected seed is now growing into a parent plant."
            : e.phase === "grown"
              ? self
                ? "One mature plant. Its pollen will fertilize its own flowers."
                : "Two mature parent plants. Pollen from one will fertilize a flower on the other."
              : e.phase === "fertilized"
                ? "Each ? slice stands for hidden information about a trait. Each new seed gets a fresh random contribution."
                : "The harvested peas are the offspring. Planting one makes it a parent in the next cross."}
      </div>
    </div>
  );
}
