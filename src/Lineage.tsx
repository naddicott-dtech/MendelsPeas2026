import { useState } from "preact/hooks";
import { phenotype, type Seed } from "./genetics";
import { Pea } from "./Garden";
import { Modal } from "./Widgets";
import { coreSeeds, type Experiment, type Session } from "./state";

/** A focused pedigree. Older crosses are expandable instead of cramming every generation onto one screen. */
export function Lineage({
  experiment,
  session,
}: {
  experiment: Experiment;
  session: Session;
}) {
  const [open, setOpen] = useState(false),
    [cross, setCross] = useState(experiment.id);
  const e = session.experiments[cross] ?? experiment;
  const label = (p: Seed) => phenotype(p).shape + " " + phenotype(p).color;
  const known = new Map(
    [
      ...coreSeeds(),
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
        class="text-button"
        data-testid="trace-parentage"
        onClick={() => {
          setCross(experiment.id);
          setOpen(true);
        }}
      >
        Trace parentage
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
