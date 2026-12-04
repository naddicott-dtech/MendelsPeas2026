import { useState } from "preact/hooks";
import { makeHonorsFounders, phenotype, type Seed } from "./genetics";
import { Pea } from "./Garden";
import { Modal } from "./Widgets";
import { coreSeeds, type Experiment, type Session } from "./state";

/** A focused pedigree. Older crosses are expandable instead of cramming every generation onto one screen. */
export function Lineage({
  experiment,
  session,
  prominent = false,
  tutorial = false,
  onOpen,
}: {
  experiment: Experiment;
  session: Session;
  prominent?: boolean;
  tutorial?: boolean;
  onOpen?: () => void;
}) {
  const [open, setOpen] = useState(false),
    [cross, setCross] = useState(experiment.id);
  const e = session.experiments[cross] ?? experiment;
  const label = (p: Seed) => phenotype(p).shape + " " + phenotype(p).color +
    (e.linked ? " · " + phenotype(p).height : "");
  const known = new Map(
    [
      ...coreSeeds(),
      ...(e.linked ? makeHonorsFounders() : []),
      ...Object.values(session.experiments).flatMap((x) => [
        ...x.parents,
        ...x.offspring,
      ]),
    ].map((p) => [p.id, p]),
  );
  function parent(p: Seed) {
    const source = p.crossId && session.experiments[p.crossId];
    const ancestors =
      p.parentIds?.map((id) => known.get(id)).filter((v): v is Seed => !!v) ??
      [];
    return (
      <div class="lineage-branch">
        {ancestors.length === 2 ? (
          <>
            <div class="lineage-founders">
              {ancestors.map((a) => (
                <div>
                  <Pea seed={a} />
                  <span>{label(a)}</span>
                </div>
              ))}
            </div>
            <div class="lineage-fork" aria-hidden="true" />
            <p class="small">{p.origin}</p>
          </>
        ) : (
          <div class="lineage-stock">
            {p.parentIds ? p.origin : "Original starting stock"}
          </div>
        )}
        <div class="lineage-selected">
          <Pea seed={p} size={60} />
          <strong>{label(p)}</strong>
          <span>{p.origin}</span>
          {source && (
            <button class="text-button" onClick={() => setCross(source.id)}>
              Trace this earlier cross
            </button>
          )}
        </div>
      </div>
    );
  }
  return (
    <>
      <button
        class={
          prominent
            ? "button lineage-cta" + (tutorial ? " first-lineage-cue" : "")
            : "text-button"
        }
        data-testid="trace-parentage"
        aria-describedby={tutorial ? "lineage-intro" : undefined}
        onClick={() => {
          setCross(experiment.id);
          setOpen(true);
          onOpen?.();
        }}
      >
        {prominent ? "Follow this seed" : "Trace parentage"}
      </button>
      {open && (
        <Modal title={"Parentage · " + e.title} close={() => setOpen(false)}>
          <p>
            Follow an offspring downward: the seed that was made in an earlier
            cross becomes a parent here.
          </p>
          <div class="lineage-parents">{e.parents.map(parent)}</div>
          <div class="lineage-join" aria-hidden="true" />
          <p class="lineage-cross-name">
            {e.title}
            {e.parents[0].id === e.parents[1].id
              ? " · same plant, self-pollinated"
              : ""}
          </p>
          <div class="lineage-children">
            {e.offspring.length ? (
              e.offspring.slice(0, 6).map((p) => <Pea seed={p} />)
            ) : (
              <span class="unknown-offspring">
                ? &nbsp; ? &nbsp; ? &nbsp; ?
              </span>
            )}
          </div>
          <p class="small muted center">
            {e.offspring.length
              ? "A few of the actual offspring from this cross."
              : "Offspring appearances are still unknown."}
          </p>
          {cross !== experiment.id && (
            <button class="button" onClick={() => setCross(experiment.id)}>
              Back to the current cross
            </button>
          )}
        </Modal>
      )}
    </>
  );
}

/** Keep the previous cross visible where its selected child becomes a new parent. */
export function CrossOrigin({
  experiment: e,
  session: s,
  onSeen,
}: {
  experiment: Experiment;
  session: Session;
  onSeen?: () => void;
}) {
  const parents = s.experiments["cross-1"]?.parents ?? coreSeeds();
  const selected = e.parents[0],
    tutorial = e.id === "cross-2" && !s.lineageSeen;
  return (
    <section
      class="cross-origin"
      data-testid="cross-origin"
      aria-label={"From Cross 1 to " + e.title}
    >
      <div class="origin-previous">
        <span class="eyebrow">Previously · Cross 1</span>
        <div class="origin-pair">
          {parents.map((p) => (
            <div>
              <Pea seed={p} size={46} />
              <span>
                {phenotype(p).shape}
                <br />
                {phenotype(p).color}
              </span>
            </div>
          ))}
        </div>
        <div class="origin-parent-join" aria-hidden="true" />
      </div>
      <div class="origin-direction" aria-hidden="true">
        <span>offspring</span>
        <svg width="65" height="24" viewBox="0 0 65 24">
          <path
            d="M2 12H58M50 5L59 12L50 19"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          />
        </svg>
      </div>
      <div class="origin-chosen">
        <Pea seed={selected} size={68} />
        <div>
          <strong>
            {phenotype(selected).shape} {phenotype(selected).color}
          </strong>
          <span>Child of Cross 1</span>
          <small>Now a parent in {e.title}</small>
        </div>
      </div>
      <div class="origin-guidance">
        {tutorial ? (
          <p id="lineage-intro">
            <strong>Follow the family connection.</strong> This seed was an
            offspring. Now you are planting it as a parent. Open its family tree
            to see the connection.
          </p>
        ) : (
          <p>
            The same seed keeps its inherited information when you plant it.
          </p>
        )}
        <Lineage
          experiment={e}
          session={s}
          prominent
          tutorial={tutorial}
          onOpen={onSeen}
        />
      </div>
    </section>
  );
}
