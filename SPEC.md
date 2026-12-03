# Mendel’s Peas 2026 — working specification

Updated 2026-12-02. Neal authorized implementation and virtual student testing in chat. This document records teacher decisions and the current prototype defaults; it supersedes the initial planning status in PLAN.md. Publishing is a separate step.

## Purpose and instructional constraints

Replace the separate Scratch simulation and Google Forms with one browser activity, targeting a **60-minute class**. Students have just played Pigeonetics but have not learned Punnett squares. They choose parents; chance determines inherited alleles. The central task is inferring the genetic information in the original peas from offspring evidence.

Teacher priorities:

- Progressive reveal: reserve working memory for the current question and hypothesis. Do not display all controls or explanations at once.
- Enforce prediction before an experiment. Clear prose is insufficient when students can collect offspring first.
- Preserve wrong hypotheses, including “green is common in shops, so it must be dominant.” Wrong hypotheses must remain runnable, without changing the underlying genetics.
- Explicitly distinguish the two traits: **each seed has shape and color**. Yellow and green are versions of one trait, not two different traits.
- Use Cross 1 / Cross 2 / Cross 3 and visible source relationships. No student-facing A/B/C/D individual labels.
- Depict seed → mature plant → flower fertilization → offspring seeds → selected offspring becomes another parent. Show actual offspring, not decorative peas unconnected to the data.
- A contribution marker must contain no hidden genotype text under a cover. Current question marks are fixed SVG geometry, never letters being masked or replaced.
- Integrate the former next-day debrief through timely help and reflection. A separate math worksheet is not the desired honors experience.

## Required sequence

These are instructional stages, not a measured timing claim. Classroom timing remains to be tested.

| Stage | Student action | Unlock condition |
|---|---|---|
| Begin | Choose Biology or Honors; offer initial dominance idea and reason. | An idea, including uncertainty, and a reason. |
| Starting seeds, first test | Predict shape/color; self-pollinate the round yellow starter; collect 10, then 90 more. | 100 offspring unlock the explicit next-starter action. |
| Starting seeds, second test | Directed handoff to wrinkled green starter; predict and self-pollinate; collect 10, then 90 more. | Both starters at 100; only then show their summary cards and true-breeding reflection. |
| Cross 1 | Original round yellow × original wrinkled green. Predict separate shape/color appearances; collect 10 then 90; explain. | 100 offspring, both offspring colors available, and explanation. Save an actual child of each color automatically. |
| Cross 2 | Actual yellow child of Cross 1 × original wrinkled green starter. Choose dominance shorthand and propose both parents’ allele pairs; test. | 100 offspring, model reflection, and sample-size reflection. |
| Cross 3 | Actual green child of Cross 1 × original wrinkled green starter. Hypothesize, test, compare with Cross 2. | 100 offspring and explanation. |
| Investigation | Biology: custom cross with a new expected pattern. Honors: linkage/RF investigation. | Route-specific data and explanations. |
| Report | Infer original starters with evidence; explain a revision; optionally compare with the model; copy/download. | Missing explanations remain labeled; optional exploration is separate. |

### Sample-size progression — teacher correction during live review

**Ten versus one hundred is required, not optional.** All core experiments, including both starter tests, begin with 10. Only afterward is the larger collection available. The first ten remain part of the larger cumulative sample. Tables retain their counts/percentages alongside the current sample, including further hundreds if collected.

The starter stage builds intuition. It does **not** ask students to explain the law of large numbers. The explicit question “Compare the first 10 with all 100 … Why trust a larger sample more?” belongs in **Cross 2**, after students have a model to test. Do not move it back to the starting-seeds page.

Do not force random data to approach the expected ratio on every batch. Larger samples usually stabilize estimates; a particular enlargement can move away from expectation. Help explains this without grading an authentic sample as wrong.

### Prediction and reveal rules

- Before planting: require both appearance predictions, or, in Crosses 2/3, a dominance choice for each trait and all four typed parent allele pairs. Honors requires a combination prediction.
- After planting: preserve and lock the first prediction. Collapse it into an expandable summary to keep the animation visible. Explanations provide room for revision.
- Plant, grow, fertilize, and collect controls appear in biological order. On phase changes, bring the active garden into view.
- **Typed allele hypotheses, not pair dropdowns:** allow a student to enter a single `R`. On leaving an invalid field, show a two-part `R | ?` circle and a Pigeonetics reminder about one copy from each parent. Ask the student to supply the other copy without selecting its version. Validate copy count and notation consistency, not agreement with the hidden genotype. Preserve earlier invalid entries separately from the completed prediction in the report. Do not silently uppercase, autofill, or transform a one-letter entry into a pair.
- No dominance defaults are preselected in the allele model. R/r versus W/w and Y/y versus G/g generate the student's predicted outcome consistently.
- Own-key checking uses the student's chosen dominance key and the parent's visible phenotype, never its hidden genotype. A proposed uppercase `R` on a wrinkled parent conflicts with R=round; the next-action link identifies the exact field to revisit. Complete, appearance-consistent but biologically wrong models remain runnable.
- Typed inputs have compact local feedback and one shared guide, avoiding four repeated explanation cards. Before planting the current default shows parental contributions around an empty Punnett frame. A controlled comparison condition uses familiar copy circles instead.
- After planting, “Your predicted letters in action” animates one contribution from each parent into each square, shows the resulting percentages, and remains beside the actual garden. It explicitly labels this as the student's hypothesis, not revealed plant genes. Shape/color tabs, replay, and reduced motion are supported. Letter case must survive styling.
- Starting-seed comparison inputs remain absent until both experiments reach 100. Provide an explicit next-starter action after the first test, and show both result summaries beside the comparison question.
- Reveal the conventional core answer only after the final conclusion and revision responses have been entered. Preserve those earlier responses when a student revises after the reveal.

## Genetics model (teacher/developer information)

The pure engine uses allele pairs and gametes, not case-by-case scripts for lesson crosses.

- Core starters: **RRYy × rryy**. Shape and color assort independently with complete dominance, random transmission, and equal survival.
- Original round yellow is true breeding for shape but not color. Original wrinkled green is true breeding for both. Core height is visually uniform.
- Each offspring retains actual inherited alleles, unique identity, parent identities, and originating cross. Saved offspring keep these across generations and reloads.
- Any pair of available individuals, including self-pollination, is valid. All nine two-locus genotype combinations are reachable; the engine supports all 81 pairings. Guided stages do not restrict the underlying breeding possibilities.
- A custom “new pattern” is evaluated from its exact expected joint distribution against earlier guided crosses, not from differing random counts. This feedback appears after the cross has been sampled.
- Student allele notation belongs to a hypothesis layer. It never changes actual inheritance.

## Visual evidence and ancestry

SVG assets are original procedural graphics. Every collected batch populates a visible tray inside the garden frame using the **actual offspring records counted by the table**. Display batch count separately from cumulative count. Show all peas for batches up to 100; for larger honors batches, explicitly identify the first 100 pictured and count the whole batch in the table.

A harvest cue connects the frame to the table: “These peas are your data. See their counts below.” Clicking it brings the table into view. Motion is brief and respects both the operating system preference and an in-app reduced-motion control.

The main scene displays parent thumbnails and origins. Crosses 2/3 keep a small, persistent Cross 1 pedigree above the garden: muted original-parent thumbnails point to the highlighted child that is now a parent. A prominent “Follow this seed” control introduces the ancestry view with a brief first-use cue; opening it dismisses the cue persistently, and reduced-motion mode uses a static highlight. “Trace parentage” opens a focused pedigree; earlier crosses can be traced without laying out every generation at once. Identical appearances never imply identical individuals. Self-pollination is labeled explicitly.

## Honors route

Honors replaces the required custom-cross slot; it does not add an entire second required lesson. Both routes retain optional open breeding afterward.

Current implementation default: height T/t replaces flower color as the third trait. Compare mature plants at the same age; do not interpret an ungrown seed's visible appearance as height.

A separate source family supplies a hybrid from true-breeding **RRYYTT × rryytt**, with shape–height phase **RT/rt**, crossed to a recessive tester. Color is independent. Shape–height linkage is an adjustable authored teaching model, explicitly not a historical map of Mendel's genes. Original core starter genotypes are unchanged.

1. Predict and observe a hybrid testcross at an initially undisclosed 10% RF. Compare shape+color with shape+height using the same offspring.
2. Describe the pattern, then access linkage/recombination explanation and explain the tester's role.
3. Choose RF from 1–49%, excluding 10. Record a new prediction; collect at least 500 offspring. Preserve the configured RF for this experiment.
4. Select recombinant categories using the founding combinations, not merely whichever counts happen to be smallest.
5. Enter two recombinant counts, total offspring, and calculated percentage. Feedback separates category/count mistakes from arithmetic. It does not require the observed estimate to exactly equal the configured RF.
6. Explain sampling differences and the interpretation of RF. State the limits of the small-distance cM approximation and what 50% can/cannot establish.

The report includes RF setting, data, prediction, chosen categories, calculation, and explanations. Optional breeding does not become an honors completion requirement.

## Report, persistence, accessibility

- Save locally in this browser, with a resume/start-fresh choice for shared devices. No login, analytics, or student-response uploads.
- Report preserves initial ideas, locked predictions, actual counts, the first-ten comparison, source relationships, RF work where applicable, and explanations. Each custom/exploration cross has its own note.
- Copy, read, and text-download controls. A report is an editable record of work, not proof of authorship or a secure assessment credential.
- Semantic controls, visible labels, keyboard access, native dialogs, focus handling, color+shape/text redundancy, and reduced motion. No required drag interaction.
- Stable test IDs expose controls and visible phases, not a separate answer key or app-state shortcut.
- Browser storage is finite; saving failures produce a visible download reminder. No backend recovery or cross-device sync is promised.

## Implementation and remaining validation

Preact + TypeScript + Vite; pure genetics engine; separate lesson state/report logic, garden graphics, controls, and ancestry view. Static output uses a relative base suitable for a GitHub Pages project path. This is an independent Git repository, connected to [MendelsPeas2026 on GitHub](https://github.com/naddicott-dtech/MendelsPeas2026) on 2026-12-03. No hosted deployment has been created.

See TESTING.md for verification evidence and the locator map. Virtual students can find workflow failures and wording friction; they cannot establish real learning, novice cognitive load, or a 60-minute completion time. Neal's live review is already informing the prototype. A classroom pilot remains necessary.

## Model revision and evidence reconciliation — discussion, 2026-12-02

Teacher clarification: the original activity allowed a new letter system for Cross 3. Neal values keeping initial predictions immutable rather than allowing students to overwrite them after seeing results. His historical grading criterion was that an initial wrong guess is acceptable, but recognizing the mistake matters for the strongest evidence of learning. He also wants discovery resolved early enough for learning to occur within this lesson.

Current implementation: each cross keeps its first committed prediction. Cross 3 has independent, initially blank key and allele fields. It permits a new model but has no explicit keep/revise decision. The custom-cross activity currently takes appearance predictions rather than carrying forward a typed allele model. Conventional answers are currently available only at the final report stage.

Proposed next refinement (not yet implemented):

1. Before Cross 3, show the previous key beside the relevant starter results; ask the student to keep or revise the model and give an evidence-based reason. Separate changing letter notation from changing a claim about dominance or allele pairs. Keep the Cross 2 prediction unchanged.
2. Allow uncertainty into Cross 3, then provide a required evidence reconciliation before regular custom breeding or honors linkage. Use a short scaffold if necessary, followed by an explanation/application rather than a correctness checkbox. The investigation becomes a transfer opportunity, not the sole chance to discover a contradiction.
3. Keep a visible record of original prediction → evidence → later interpretation. Explain that revision is valued; restarting is not necessary for a strong report. A student whose model holds up should explain its support rather than invent a change of mind.

Reason for the checkpoint: a 50:50 outcome in Cross 2 alone does not identify dominance. Under a green-dominant key, yellow `gg` × green `Gg` predicts that same color ratio and fits the current parents' appearances, while conflicting with earlier self-cross evidence. A custom cross need not distinguish competing explanations, so it cannot guarantee resolution. These are design arguments, not findings about real students from the synthetic trials.

## Just-in-time notation and dominance — implemented teacher requests, 2026-12-02

- `GY` (or `RW`) elicits a short explanation that the two entries represent copies of one gene in this pea model. Feedback uses the student's chosen key, without filling or translating the pair. “One letter per trait” is not taught as a universal biological rule.
- An appearance/key contradiction such as `Rr` for wrinkled under R=round, or `Ww` for round under W=wrinkled, reteaches complete dominance symmetrically. The student can revise the pair or the dominance idea. Checks remain independent of hidden genotype.
- Optional, revealable help explains longer gene symbols such as BRCA1, wt/+ conventions, and ABO notation; a separate extension explains incomplete dominance, codominance and multiple-gene influences. Beginner help remains short and the extra content is closed until requested.
- Incomplete penetrance has only a brief curiosity mention in the inheritance-pattern extension. Neal explicitly excludes remembering this term from expectations for **both Biology and Honors**. It must not enter assessment questions, completion gates or report requirements.
- The ready message names completed entries rather than implying the model has been confirmed. Earlier hypotheses remain preserved.

See [synthetic walkthrough findings](docs/research/2026-12-02-punnett/SUMMARY.md) for four frozen-version trials and the boundary between observed interaction, hypotheses about learners, and proposed next iterations.

## Collection-phase evidence layout — teacher corrections, 2026-12-02

Neal reported that counts were too far from the visual harvest in a narrow chat-side window. Root reproduced this at 700 × 850: before the change, the first-ten combination table began about 1,084 CSS pixels below the bottom of the harvest display, with the full Punnett explanation between them.

Implemented: once offspring are collected, the actual batch and its results share the garden frame. Results follow the peas directly. The full predicted-letter animation collapses into “Review your predicted letters in action” below the collection controls, remains reopenable/replayable, and preserves the committed hypothesis. The initial planting demonstration remains expanded before any data exist. The first harvest scrolls to the batch start so the following counts can be seen.

A second teacher correction distinguished per-trait predictions from joint appearances: 50% round does not contradict four combination categories near 25% each. Core results now prioritize separate Shape and Color cards. Each compares the student's committed prediction with observed counts/percentages, retaining first-ten comparisons when the total reaches 100. Cards explicitly include both versions of the other trait. Four-category counts remain in a collapsed “See shape + color combinations” section. Honors retains its prominent joint table and shape+color / shape+height switch for linkage/RF work. No random samples or probability rules changed.

## Open breeding and the report challenge — implemented, 2026-12-02

Teacher correction: “Design a different outcome” overemphasized completing one prescribed task and hid the freedom of the original Scratch garden. The investigation is now titled “What will you grow next?” A seed collection exposes every collected core/custom harvest by source cross, including both starter self-pollinations and all Cross 2 appearances. The collection starts open on first entry and can collapse while experimenting.

Students save an actual individual of an observed appearance into the two parent lists. A repeated pick takes the next unsaved matching individual in collection order; selection never favors a hidden genotype. Two visually identical seeds remain different individuals. No genotype, inferred purity, or “true breeding” badge is exposed. Earlier harvests and descendants remain available for more generations; honors source families stay separate from core breeding. Optional ideas invite crossing offspring, testing a line by self-pollination, or comparing same-looking seeds.

Neal reaffirmed that an original self-cross or any earlier guided expected pattern must not satisfy the required custom investigation. Repeats remain available as experiments; they are explicitly labeled as not meeting the report challenge. The existing finish gate requires 100 offspring, a new underlying expected joint distribution relative to the guided experiments (not merely different random counts), and an explanation. An optional hint asks whether the student could produce roughly 75% round / 25% wrinkled without identifying the parents. Other experiments remain in the record.
