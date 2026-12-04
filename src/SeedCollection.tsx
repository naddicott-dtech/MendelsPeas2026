import { useState } from "preact/hooks";
import { aggregateCounts, phenotype, type Seed } from "./genetics";
import { nextCollectableSeed, type Session } from "./state";
import { Pea } from "./Garden";
import { SelectField } from "./Widgets";

export function SeedCollection({
  session: s,
  onSave,
  expanded,
  experimentId,
}: {
  session: Session;
  onSave: (seed: Seed) => void;
  expanded: boolean;
  experimentId?: string;
}) {
  const sources = Object.values(s.experiments).filter(
    (e) => !e.linked && e.offspring.length > 0,
  );
  const [sourceId, setSourceId] = useState(
    () =>
      sources.find((e) => e.id === "cross-2")?.id ?? sources.at(-1)?.id ?? "",
  );
  const [notice, setNotice] = useState("");
  const source = sources.find((e) => e.id === (experimentId ?? sourceId)) ?? sources.at(-1);
  if (!source) return null;
  const counts = aggregateCounts(source.offspring).shapeColor;
  return (
    <details
      open={expanded}
      class="seed-collection"
      data-testid="seed-collection"
      aria-labelledby="collection-title"
    >
      <summary id="collection-title">
        {experimentId
          ? `Save seeds from ${source.title} · optional`
          : "Your seed collection · choose from every harvest"}
      </summary>
      <p>
        {experimentId
          ? `All ${source.offspring.length} offspring are still here. Save favorites for Your investigation now, or choose from this harvest when you get there.`
          : "Every cross you have grown is still here. Pick seeds to add to your parent choices below."}
      </p>
      {!experimentId && <SelectField
        id="seed-collection-source"
        label="Seeds from"
        placeholder="Choose a harvest"
        value={source.id}
        onChange={(id) => {
          setSourceId(id);
          setNotice("");
        }}
        options={sources.map((e) => [
          e.id,
          e.title + " · " + e.offspring.length + " offspring",
        ])}
      />}
      <div class="collection-appearances">
        {Object.entries(counts)
          .filter(([, count]) => count > 0)
          .map(([appearance, count]) => {
            const [shape, color] = appearance.split("-");
            const candidate = nextCollectableSeed(
              source,
              s.savedSeeds,
              shape,
              color,
            );
            const shown =
              candidate ??
              source.offspring.find((seed) => {
                const p = phenotype(seed);
                return p.shape === shape && p.color === color;
              })!;
            const saved = source.offspring.filter((seed) => {
              const p = phenotype(seed);
              return (
                p.shape === shape &&
                p.color === color &&
                s.savedSeeds.some((held) => held.id === seed.id)
              );
            }).length;
            return (
              <article class="collection-appearance">
                <Pea seed={shown} size={62} />
                <h4>
                  {shape} {color}
                </h4>
                <p>
                  {count} grown · {saved} saved
                </p>
                <button
                  class="button small"
                  data-testid={"collection-save-" + appearance}
                  aria-label={
                    "Save " +
                    (saved ? "another" : "one") +
                    " " +
                    shape +
                    " " +
                    color +
                    " seed from " +
                    source.title
                  }
                  disabled={!candidate}
                  onClick={() => {
                    if (!candidate) return;
                    onSave(candidate);
                    setNotice(
                      "Added a " +
                        shape +
                        " " +
                        color +
                        " seed from " +
                        source.title +
                        (experimentId
                          ? ". Saved for Your investigation."
                          : ". It is available in both parent lists below."),
                    );
                  }}
                >
                  {!candidate
                    ? "All saved"
                    : saved
                      ? "Save another"
                      : "Save one seed"}
                </button>
              </article>
            );
          })}
      </div>
      <p class="collection-notice" role="status">
        {notice}
      </p>
      <p class="small muted">
        Each pick saves a different actual seed. Same appearance does not
        guarantee the same genes. Use offspring evidence to investigate what a
        seed carries.
      </p>
      {!experimentId && <details class="breeding-ideas">
        <summary>Ideas to explore</summary>
        <ul>
          <li>What happens when two offspring become parents?</li>
          <li>
            Can you find a seed whose offspring keep its appearance when it
            self-pollinates?
          </li>
          <li>
            Do two seeds that look alike produce the same pattern of offspring?
          </li>
        </ul>
        <p>
          Save a child from your experiment and keep breeding. Each new
          generation joins this collection.
        </p>
      </details>}
    </details>
  );
}
