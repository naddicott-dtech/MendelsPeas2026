# Synthetic novice walkthrough — square introduction

Date: 2026-12-02. Condition: `trial=ab-novice-square`, `modelIntro=square`, `studySeed=317`. One browser-only walkthrough, Cross 2 through an unrun Cross 3 setup. Prepared starter tests, Cross 1, and earlier answers were facilitator fixtures, not actions or learning demonstrated by this agent. No implementation, storage, network, or other study reports were inspected.

## Scripted assumptions and boundaries

Assigned profile: prior Pigeonetics, vague inheritance knowledge, no Punnett-square understanding, tentative one-letter-per-visible-trait misconception. Mandated initial hypothesis: Round/Green dominant, `R` in both shape fields and `G` in both color fields. These errors were scripted, not emergent student confusion. Revisions responded to visible evidence; agent reasoning does not estimate typical novice success or effort.

## Chronological actions, expectations, evidence, recovery

| Action | Immediate expectation or question | Visible evidence and recovery |
| --- | --- | --- |
| Resume prepared investigation. | Identify current parents and next task. | Cross 2 requested a yellow Cross 1 offspring crossed with the original wrinkled green starter. The lineage strip explicitly said “Child of Cross 1” and “Now a parent in Cross 2.” |
| Choose Round and Green; enter R/G for both parents. | Starting one-letter hypothesis might describe appearances. | Plant stayed disabled. Selected shape said “Add the second copy.” Selected color said G means green but this parent is yellow; other shape said R means round but this parent is wrinkled. The shared hint connected two copies to Pigeonetics. |
| Click the next-fix link; enter RR/gg × rr/GG. | Supply second copies and obey the chosen key. | Plant became enabled with “Your model is ready to test.” This checked entry completeness/appearance consistency, not agreement with all earlier experiments. |
| Follow this seed; trace earlier cross; open experiment history and dominance help. | Find whether these proposed copies could have come from the named parents. | Pedigree showed actual Cross 1 offspring of both colors. History supplied yellow self: 75 round yellow/25 round green; green self: 100 wrinkled green; Cross 1: 53 round yellow/47 round green. Help explained different copies, dominance, and recessive appearance. |
| Revise to Round/Yellow, Rr/Yy × rr/yy; inspect Shape and Color. | Reconcile inheritance and prior evidence. | Changing the color key retained G/g entries and flagged “Your color key uses Y/y.” After replacement, both views placed parent copies outside a blank middle; Plant enabled. |
| Plant; inspect both prediction views and screenshots. | Discover what the outside letters do. | The middle filled with Rr/rr or Yy/yy. Text explained one copy from each parent, four equally likely pairings, and 50% predictions. “YOUR HYPOTHESIS · NOT REVEALED PLANT GENES” distinguished prediction from observation. |
| Grow, cross-pollinate, collect 10; use the counts link. | Compare actual offspring with half/half predictions. | First ten were 1 round yellow, 2 round green, 3 wrinkled yellow, 4 wrinkled green: 30% round and 40% yellow. The next action explicitly requested 90 more. |
| Collect 90; inspect sample-size help; explain results. | Check whether the small-sample mismatch persists. | Totals became 22/26/26/26, hence 48% round and 48% yellow. First-ten percentages remained alongside totals. Help said chance per offspring, not every second pea; proportions usually settle nearer expectation without guaranteeing exact agreement. |
| Continue; prepare Cross 3 without planting. | Transfer the same model when one parent changes. | Cross 3 explicitly selected a green Cross 1 offspring with the same original starter. Entered Rr/yy × rr/yy using Round/Yellow. Plant enabled; stopped before running. |

Revision involved inference, not revealed genotypes: `gg` self cannot supply G for green offspring; Yellow-dominant Yy can explain both colors. The round Cross 1 child needs r from its wrinkled parent, motivating Rr. History and dominance help supported these deductions; field feedback alone did not.

## Three task-state ledgers

These are a design heuristic with at most three active chunks, not a simulation of actual forgetting.

**Before correction:** (1) Goal: predict Cross 2. (2) Parents: round yellow Cross 1 child plus original wrinkled green starter. (3) Model: Round/Green, single R/G entries; feedback requires two copies and phenotype consistency. Needed lookup: two-copy meaning and earlier family evidence.

**After planting:** (1) Goal: grow, pollinate, compare offspring. (2) Parents: Cross 1 child now a parent, alongside original starter. (3) Model: Rr/Yy × rr/yy, 50% round/50% yellow; possibilities, not plant genes. Shape/Color switching externalized separate predictions.

**After results:** (1) Goal: explain sample size, transfer to Cross 3. (2) Parents: replace the yellow child with a green Cross 1 sibling. (3) Evidence: 48% round/48% yellow support 50% predictions; recorded prediction remains available. Needed lookup: sample-size help clarified chance versus exact alternation.

## Identical post-task probes

- **One outside letter:** one possible copy contributed by the identified parent. Supported by the top/side labels and “Each parent can pass on one of its two copies.” It is not the whole visible trait or whole parent.
- **One box:** a proposed offspring allele pair, receiving one copy from each parent. Explicitly supported after planting. The blank pre-plant center alone did not explain its construction.
- **Four boxes = four guaranteed offspring?** No. Explicitly supported by “predicted possibilities,” “equally likely,” fresh random contributions during fertilization, and the chance-per-offspring help. Ten actual offspring also differed from exact predicted proportions.
- **What still needs checking?** Other crosses and prior evidence must also fit, and persistent large mismatches warrant revision. That is supported by the Cross 2 introduction and sample-size help. The broader claim that matching one ratio cannot uniquely identify all hidden genetics is an inference; the interface did not demonstrate competing equivalent models here.

Matching 48% to 50% increased support; the submitted answer explicitly avoided claiming proof. No automatic correctness message was observed. This caution partly reflects agent habits, not demonstrated novice resistance to overconfidence.

## Observed issues and speculation

- **Moderate:** “Your model is ready to test” appeared for RR/gg × rr/GG even though earlier evidence conflicted. Allowing a test is productive, but “ready” can be mistaken for conceptual validation. Historical checking required opening another surface.
- **Moderate:** simultaneous entry issues were distributed across compact field feedback, the shared current-field hint, and a different first-fix footer link. In the initial screenshot the shared panel discussed the last color field while Next requested the selected shape. All guidance was actionable, but integrating its scope required attention.
- **Low:** the first post-plant color screenshot caught blank cells during animation, although the accessibility representation already contained completed pairs. A later screenshot showed the filled cells and ratio. Transient blankness should not be mistaken for a failed model display; Replay was visible.
- **Low:** Cross 3 restarted dominance choices blank. Re-entering the established key was possible, but continuity depended on remembering or consulting the earlier model.

Visual inspection found the side panel and field feedback readable and spatially associated. The footer Next link was visible near the disabled Plant button. After planting, the hypothesis label was present but smaller than the prediction heading. Speculation: some students may skip that qualifier or the history check; this run does not measure either behavior.

This is one instructed synthetic trial with deliberate lookups, no participant observation, and no learning-effect measurement. No variant comparison or winning-condition recommendation follows from it.
