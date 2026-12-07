# Mendel’s Peas 2026 — working specification

Updated 2026-12-07. Neal authorized implementation and virtual student testing in chat. This document records teacher decisions and the current prototype defaults; it supersedes the initial planning status in PLAN.md. Publishing is a separate step.

## Purpose and instructional constraints

Replace the separate Scratch simulation and Google Forms with one browser activity, targeting a **60-minute class**. Students have just played Pigeonetics but have not learned Punnett squares. They choose parents; chance determines inherited alleles. The central task is inferring the genetic information in the original peas from offspring evidence.

Teacher priorities:

- Progressive reveal: reserve working memory for the current question and hypothesis. Do not display all controls or explanations at once.
- Enforce prediction before an experiment. Clear prose is insufficient when students can collect offspring first.
- Preserve wrong hypotheses, including “green is common in shops, so it must be dominant.” Wrong hypotheses must remain runnable, without changing the underlying genetics.
- Explicitly distinguish the two traits: **each seed has shape and color**. Yellow and green are versions of one trait, not two different traits.
- Use Cross 1 / Cross 2 / Cross 3 and visible source relationships. No student-facing A/B/C/D individual labels.
- Depict seed → mature plant → flower fertilization → offspring seeds → selected offspring becomes another parent. Show actual offspring, not decorative peas unconnected to the data.
- Fertilization follows one gene (color): spin a parent’s two hidden copies, transmit one copy via pollen and one via the egg, then show two copies together in a developing seed within a pod. Self-pollination has one parent-copy circle; a cross has two. Other genes follow the same one-copy-per-parent rule, without implying independent assortment. Reduced motion shows the finished diagram.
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
| Cross 2 | Actual yellow child of Cross 1 × original wrinkled green starter. Choose dominance shorthand and propose both parents’ allele pairs; test. | 100 offspring, explicit keep/revise decision with evidence reason, and sample-size reflection. |
| Cross 3 | Actual green child of Cross 1 × original wrinkled green starter. Use the reviewed key; enter fresh allele pairs, test, then reconcile the original starters. | 100 offspring, checked starter model, and one evidence/revision explanation. |
| Investigation | Biology: aim for a new expected pattern; wrinkled-yellow alternative or explicit repeat continuation also permitted (2026-12-07). Honors: linkage/RF investigation. | Route-specific data and explanations. |
| Report | Review preserved guesses, model revisions and data; copy/download. No repeat conclusion questions. | Completed debrief and route-specific investigation; optional exploration is separate. |

### Sample-size progression — teacher correction during live review

**Ten versus one hundred is required, not optional.** All core experiments, including both starter tests, begin with 10. Only afterward is the larger collection available. The first ten remain part of the larger cumulative sample. Tables retain their counts/percentages alongside the current sample, including further hundreds if collected.

The starter stage builds intuition. It does **not** ask students to explain the law of large numbers. The explicit question “Compare the first 10 with all 100 … Why trust a larger sample more?” belongs in **Cross 2**, after students have a model to test. Do not move it back to the starting-seeds page.

Do not force random data to approach the expected ratio on every batch. Larger samples usually stabilize estimates; a particular enlargement can move away from expectation. Help explains this without grading an authentic sample as wrong.

### Prediction and reveal rules

- Before planting: require both appearance predictions, or, in Crosses 2/3, a dominance choice for each trait and all four typed parent allele pairs. Honors requires a combination prediction.
- After planting: preserve and lock the first prediction. Collapse it into an expandable summary to keep the animation visible. Explanations provide room for revision.
- Teacher correction, 2026-12-04: compact predictions must name both phenotypes within each trait (for example, “75% round, 25% wrinkled · 75% yellow, 25% green”). At 100%, omit only the zero-percent counterpart, so an all-green prediction reads “100% green,” not “0% yellow.” Apply the same convention to checkpoint model summaries, results predictions and reports. Always naming round/yellow alone subtly cues the hidden dominance answer; students should infer it from evidence.
- Plant, grow, fertilize, and collect controls appear in biological order. On phase changes, bring the active garden into view.
- **Typed allele hypotheses, not pair dropdowns:** allow a student to enter a single `R`. On leaving an invalid field, show a two-part `R | ?` circle and a Pigeonetics reminder about one copy from each parent. Ask the student to supply the other copy without selecting its version. Validate copy count and notation consistency, not agreement with the hidden genotype. Preserve earlier invalid entries separately from the completed prediction in the report. Do not silently uppercase, autofill, or transform a one-letter entry into a pair.
- Cross 2 has no preselected dominance defaults. Cross 3 carries only the key explicitly kept/revised at the checkpoint; its four parent allele fields start empty. R/r versus W/w and Y/y versus G/g generate the student's predicted outcome consistently.
- Own-key checking uses the student's chosen dominance key and the parent's visible phenotype, never its hidden genotype. A proposed uppercase `R` on a wrinkled parent conflicts with R=round; the next-action link identifies the exact field to revisit. Complete, appearance-consistent but biologically wrong models remain runnable.
- Typed inputs have compact local feedback and one shared guide, avoiding four repeated explanation cards. Before planting the current default shows parental contributions around an empty Punnett frame. A controlled comparison condition uses familiar copy circles instead.
- After planting, “Your predicted letters in action” animates one contribution from each parent into each square, shows the resulting percentages, and remains beside the actual garden. It explicitly labels this as the student's hypothesis, not revealed plant genes. Shape/color tabs, replay, and reduced motion are supported. Letter case must survive styling.
- Starting-seed comparison inputs remain absent until both experiments reach 100. Provide an explicit next-starter action after the first test, and show both result summaries beside the comparison question.
- After Cross 3, require a submitted original-starter model before offering the evidence walkthrough. Save each submitted model before feedback. Resolve the core model before either investigation route; retain uncertainty and wrong guesses in the report.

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

### Teacher correction: identifying linkage is part of the puzzle — 2026-12-03

Adopted requirement: students must use demonstrated/collected testcross evidence to decide **which trait pairing is linked and which is unlinked**. Do not identify the linked pair in About, early help, labels or setup instructions before this decision. About now describes investigating inheritance together without naming either pairing’s relationship.

Neal’s original classroom demo contrasted a linked 2×2 Punnett representation with two independently assorted single-gene squares (and their nine combined genotype classes), then asked students to identify the linked versus unlinked pairing from a demonstrated testcross. Preserve this comparison as a design reference for the honors puzzle; the implemented checkpoint below uses joint-count tables and a staged explanation. A fuller animated Punnett comparison remains optional future work. Keep the crosses explicit: nine combined genotype classes describe the two-locus heterozygote × heterozygote comparison, not the recessive testcross’s possible offspring classes. The linked two-gamete square is the no-recombination limiting case; a nonzero RF permits recombinant gametes.

Status, updated 2026-12-04: explicit pairing decision and whole-flow spoiler audit implemented. At least 100 observed testcross offspring unlock equally prominent tables for all three pairings: shape+color, shape+height and color+height. The completed garden collapses but stays reopenable. Students commit a pairing and evidence before the answer or linkage-specific help mounts. A generic optional clue explains expected testcross patterns without identifying the configured pair. Original founder descriptions treat all three traits symmetrically.

The recorded first choice, written evidence and count snapshot are immutable. After the answer, students keep or revise to the supported pairing and explain the evidence and tester’s role. This replaces the two older open-ended honors prompts. RF controls and calculation work require that saved review. Wrong first choices are accepted; a correct final pairing and non-placeholder explanation are required, but prose is not automatically graded for scientific quality. Actual counts are repeated in the explanation beside the reflection.

Earlier saved RF experiments stay intact but do not bypass the new checkpoint; the report marks decisions recorded after prior RF work rather than implying they were blind. Generated reports withhold hidden RF settings until review completion and withhold the model answer until the first decision. About, source family, footer, garden, help access and report/export were audited. No sampling/genetics behavior changed. Neal tested optional honors on 2026-12-04 and requested the visual source family and missing color+height comparison below.


Honors replaces the required custom-cross slot; it does not add an entire second required lesson. Both routes retain optional open breeding afterward.

Current implementation default: height T/t replaces flower color as the third trait. Compare mature plants at the same age; do not interpret an ungrown seed's visible appearance as height.

A separate source family supplies a hybrid from true-breeding **RRYYTT × rryytt**, with shape–height phase **RT/rt**, crossed to a recessive tester. Color is independent. Shape–height linkage is an adjustable authored teaching model, explicitly not a historical map of Mendel's genes. Original core starter genotypes are unchanged.

Before first planting, a three-step visual walkthrough replaces the prose-only source description: true-breeding P founders → their F1 trihybrid → that same F1 crossed with the homozygous-recessive tester. Reuse actual garden plant/pea assets at matching height scales and familiar split-circle copies. Show one contribution from each founder forming Rr, Yy and Tt; explain P, F1, trihybrid and homozygous recessive in place. The three genes have separate copy circles, not a chromosome map that reveals linkage. The final panel points to unknown test-cross offspring. Each step moves its diagram into view. Completing the walkthrough opens prediction; it adds no written response. The diagram remains reopenable. Existing honors experiments are not blocked by this introduction.

1. Predict and observe a hybrid testcross at an initially undisclosed 10% RF. Compare shape+color, shape+height and color+height using the same offspring. Color+height counts derive from existing joint phenotype counts, including old saved samples; no resampling or genetics change.
2. Commit a pairing and evidence from all three tables; then access the explanation and save a keep/revise response including the tester’s role before RF unlocks. Choices include any one pairing, more than one, or none; old two-pairing answers remain identifiable in the record.
3. Choose RF from 1–49%, excluding 10. Record a new prediction; collect at least 500 offspring. Preserve the configured RF for this experiment.
4. Select recombinant categories using the founding combinations, not merely whichever counts happen to be smallest.
5. Enter two recombinant counts, total offspring, and calculated percentage. Feedback separates category/count mistakes from arithmetic. It does not require the observed estimate to exactly equal the configured RF.
6. Explain sampling differences and the interpretation of RF. State the limits of the small-distance cM approximation and what 50% can/cannot establish.

The report includes RF setting, data, prediction, chosen categories, calculation, and explanations. Optional breeding does not become an honors completion requirement.

Optional honors from a regular student's report stays optional: Biology completion does not imply RF completion. The open/closed panel state persists across reloads/live updates. Older optional honors work with a blank RF answer reopens on resume unless explicitly closed. The report labels an unfinished optional RF calculation. The Honors route keeps Build my report disabled until its required RF inputs and explanations are entered; students can check their calculation without being navigated away. A checked-correct calculation is not a separate completion gate.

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

Implemented 2026-12-03, explicitly authorized by Neal:

1. At the end of Cross 2, replace its generic reflection with **keep/revise**. Show the committed Cross 2 model and actual starter-test/Cross 2 counts inline. Record the chosen next key and evidence-based reason immutably on Continue. Both choices may retain uncertainty. A wrong but internally consistent key is still runnable in Cross 3.
2. Carry the chosen key into Cross 3, but never copy the yellow child's allele pairs into the green child. Students enter four fresh pairs. Earlier predictions stay locked.
3. After Cross 3, replace its generic comparison plus the final-page conclusion/revision prompts with one integrated debrief. Show all five guided samples, ask for the two original starters' typed pairs and key, and record each submitted model before giving evidence feedback. An optional walkthrough becomes available after the first submitted model.
4. Target contradictions: green dominance makes a yellow starter gg, which cannot produce green by selfing; wrinkled dominance conflicts with the true-breeding starter/Cross 1 evidence; YY cannot explain green in yellow selfing. RR is described as better supported than Rr, with an explicit finite-sample caveat. The walkthrough identifies the authored simulation genotypes instead of claiming that 100 offspring logically prove homozygosity.
5. Once the starter model is checked, require one short explanation using a starter test and a later cross and describing what was kept/changed. The app checks presence, not semantic correctness of prose. Completion is a workflow record, not certified comprehension. The explanation is locked on submission and carried into the report.
6. Both Biology and Honors require this debrief before their branch. Legacy saved sessions already at the branch/report receive the new debrief there; old notes and experiments remain intact. They are not retroactively assigned a keep/revise decision they never made.

There are two fewer required prose responses across the core/report sequence, with four typed starter allele fields and a keep/revise choice added. This is a workload tradeoff, not a measured time saving. No new top-level lesson page is introduced.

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

**Historical rule, superseded by the 2026-12-07 correction below:** Neal reaffirmed that an original self-cross or any earlier guided expected pattern must not satisfy the required custom investigation. Repeats remain available as experiments; they are explicitly labeled as not meeting the report challenge. The existing finish gate requires 100 offspring, a new underlying expected joint distribution relative to the guided experiments (not merely different random counts), and an explanation. An optional hint asks whether the student could produce roughly 75% round / 25% wrinkled without identifying the parents. Other experiments remain in the record.

## Focused checkpoint workspace — implemented, 2026-12-03

Updated by teacher correction, 2026-12-04: the earlier mid-page transition misleadingly let students leave before encountering seed saving. Crosses 2/3 now have one **Next** action at the end of the experiment, after results, optional reviews and the seed tray. It stays disabled until 100 offspring. Its hint explains that saving is optional and every offspring remains available later. Entering the checkpoint folds the completed experiment into one reopenable row and focuses the checkpoint. The chosen checkpoint view persists through reload; older saved investigations with checkpoint answers open directly in that view. Reopening restores the full garden, prediction, counts, collection controls and ancestry. It changes no experimental records.

The checkpoint begins with a collapsed **Save seeds from Cross 2/3 · optional** drawer. Students can save actual offspring by observed appearance without reopening the garden or losing their explanation. It uses the existing seed collection, keeps the current cross explicit, and does not expose hidden genes. All harvests also remain selectable in Your investigation. Manual QA verified saving a wrinkled yellow Cross 2 seed while preserving a typed uncertainty response, returning from the reopened experiment, and the drawer's visibility at the checkpoint scroll target.

Keep/revise uses a compact table of both starter tests and Cross 2 beside the decision/reason at desktop widths, immediately above on narrow screens. The sampling prompt has its own first-ten/full-sample percentage and count table beside it, with both shapes and both colors and explicit denominators.

In the debrief, the full five-experiment evidence table accompanies the starter-model fields. After a successful check, those fields fold into a reopenable model summary. The writing area shows both starter tests and a selectable later cross (1–3), directly beside/above the explanation. This keeps relevant evidence close without displaying all five rows throughout writing. Desktop evidence stays alongside longer fields using sticky positioning within its section; narrow screens stack normally without an overlay.


## Connected garden and direct interaction — implemented 2026-12-03

Teacher-approved art/interactivity pass: keep a cartoon style while using reference-informed pea anatomy and a continuous flower → attached pod → tray → counts story. The botanical reference is [Kew’s pea profile](https://www.kew.org/plants/pea); the visual maturity/plant/pod reference is page 2 of the [Manitoba Pulse & Soybean Growers harvest guide](https://manitobapulse.ca/wp-content/uploads/2021/05/Field-Pea-DESICCATION-Guide-_May-2021_Final.pdf). [John Innes Centre](https://jic.ac.uk/research-impact/our-strategic-research-programmes/harnessing-biosynthesis-for-sustainable-food-and-health-hbio/impact/peas/the-history-of-pea-research-at-the-john-innes-centre/unravelling-the-riddle-of-round-and-wrinkled-pea-seeds-2/) describes wrinkling as seeds mature and dry. Draw original SVGs; reference images are not embedded in the app.

- Slimmer stems, leaflets, tendrils and pea-flower banner/wings/keel replace the generic plant. Pods hang from side stems; an enlarged opened pod preserves legibility. Mature wrinkled peas have irregular outlines and crease marks.
- Only the egg-bearing parent displays the offspring pods of a controlled cross. A self-pollinated plant supplies both contributions and carries its own pods. Tall/short plants remain compared at the same age.
- Pod contents are ordered groups from the actual latest harvest, never decorative resampling or genotype-selected examples. Five seeds per illustrated pod is an explicitly labeled display convention, not a new biological assumption in the engine. The first ten populate two pods; larger harvests populate the remaining flower sites. Additional groups are browsable as pods grown over time.
- Flowers fade as pods lengthen and ripen. A short stream of actual sampled peas moves toward the tray; tray entries then appear. Larger batches use representative motion rather than hundreds of individual animation steps. The tray shows up to 100 actual offspring and explicitly labels larger batches; all offspring remain counted and available in the collection.
- Seed/pot, growing plant, flower and pod-bearing plant are direct click/keyboard targets. Existing labeled buttons remain. Both routes obey the same prediction requirements; required core first-ten/then-ninety sequence is unchanged. A visible cue names the currently available action. Enter/Space support and reduced-motion end states are required.
- Pod browsing changes only the pictured group, never the sample, counts or saved individuals. Reloading cannot resample a harvest. Artwork is illustrative; it is not a detailed growth, yield or pollination simulation.

Visual comparison notes and limitations: [art-pass review](docs/qa/art-pass/REVIEW.md). The honors linkage-puzzle audit was subsequently completed; see Honors route above.


## Saved individuals and compact source groups — 2026-12-03

Teacher correction: saved status must never imply that an equivalent genotype already exists. Save/deduplicate only by individual ID. Same-looking individuals, including genetically identical ones, remain separately saveable. The complete experiment tray explicitly includes earlier batches, numbers individuals in harvest order and distinguishes Cross 1’s automatic saved offspring from manually saved individuals.

Regular parent choices now share one catalog with an origin filter: Original seeds; From self-pollination; From Cross 1; From Cross 2; From Cross 3; From your custom crosses. Optional exploration descendants are in the custom category. Rows repeat the specific source and stable source-relative seed number; unknown legacy origins remain in Other saved seeds. Original stock stays distinct from self-pollinated offspring. The existing exclusion of honors source stock from regular breeding is retained.

Both chosen parents stay visible in a sticky summary while browsing. Each row can supply either contribution, and Use the first seed for both explicitly selects the same individual for self-pollination. Switching origin or saving additional individuals does not change existing parent choices. A collapsed Saved seeds by origin view inside each tray provides the same regular-garden catalog without parent-selection controls.

Two compact prototypes were tried by fresh synthetic agents: source accordions and a single-source filter. Both completed the assigned tasks; root selected the filter for compactness and added the sticky summary after trial observations. See [findings](docs/research/2026-12-03-seed-picker/SUMMARY.md). These trials do not establish human learning or an A/B winner. Development-only `?seedStudy=groups` / `?seedStudy=filter` routes use isolated synthetic fixtures, never student/teacher lesson storage, and are omitted from production builds.

### Self-pollination uses two separate draws — 2026-12-03

Teacher correction: a single shuffle followed by simultaneous pollen/egg departures looked like dealing out the parent's two alleles as a fixed pair. Selfing now shows one parent circle retaining both copies: shuffle for pollen, send its one-copy contribution to the flower, reshuffle for the egg, send its one-copy contribution, then develop the seed. Pollen waits visibly during the second shuffle. Labels cue “1. Pollen: one draw” and “2. Egg: a fresh draw”; the two-copy seed label appears only after both arrive. Caption explains that the same version can be passed on twice. This is a probability illustration of separate gamete formation followed by fertilization, not a claim that gametes form in that temporal order during pollination. Hidden question marks remain geometry; genetics sampling and cross-pollination animation are unchanged. Reduced motion shows the completed two-contribution diagram.

### Cross 2/3 must visibly end with a next step — 2026-12-03

Teacher found the picture-frame “Use these results” handoff did not feel like navigation, particularly after scrolling to save seeds. Both crossings now have an explicit Next control below the entire experiment/tray, disabled with a sample-count hint until100 offspring. The in-picture handoff uses the same Next wording. Activating either still collapses the completed garden and opens the existing reflection beside its evidence. Saving seeds is optional and never a gate. No reflection requirements changed.

### Explain a blocked Continue at Cross 2 — 2026-12-03

Teacher's mock struggling learner filled the review with `idk` and sampling response with “there are more of them,” then could not see why Continue stayed disabled. The existing non-placeholder check rejects `idk`, `n/a`, question marks or periods alone; it is not semantic assessment and does accept the latter sampling response. Do not imply that a filled field has been scientifically graded.

The keep/revise checkpoint now shows inline feedback on a rejected placeholder, including a sentence starter for a specific uncertainty. Continue lists only unfinished requirements, with focus/scroll links to the relevant choices or fields. Missing Keep/Revise or revised keys are named explicitly. Specific uncertainty remains valid, and keeping an incorrect but previously runnable model remains possible. Gate criteria and immutable committed guesses are unchanged. Sampling prompt and report use the actual Cross2 sample total, including300 or more.


## Contribution-tracing debrief replacement — adopted 2026-12-04

Supersedes the required debrief prose task and its writing-area layout above. Keep the original-starter genotype submission/check and all immutable earlier guesses. After a checked model, show color-only contribution checks one at a time: the recorded earlier green-dominant key (even if corrected before the first starter submission), the checked Yy starter, and a different proposed YY yellow seed with 1,000 offspring. If no earlier green key exists, compare the first submitted starter color model when it differs and uses its key consistently; skip a redundant or malformed earlier trace.

Each check asks which versions pollen and egg could each supply, then whether green offspring are possible. “Y or y” means alternatives across separate draws, never two copies in one gamete. A split parent circle, the key, and the yellow starter’s actual counts accompany the current task. Feedback explicitly connects gg under the earlier green key to its inability to explain green offspring. The Yy check explains four equally likely pairings and an approximate 3:1 expectation. The YY case tests that larger samples cannot create absent alleles.

“I don’t know how to predict this yet” records a help request and opens an example. After a retry, a still-uncertain learner may record that they need help and continue; the UI/report explicitly distinguish this from a checked trace. Original choices, help requests, retries, and unresolved outcomes persist. The final report uses contribution words (“Y or y, one at a time”), not a two-letter gamete label. There is no required new prose field or keyword/length grading. Previously completed written debriefs remain valid and retain their text; in-progress work uses the replacement. Completion does not certify mastery.

Trials and verification: docs/research/2026-12-04-contribution-trace/RESULTS.md. This is an implemented change; classroom timing and human-learning effects remain unmeasured.

## Optional RF repeats and adaptive chromosomes — 2026-12-04

Teacher decision: after completing honors, provide **Try another RF**, accepting whole-number settings from 0 through 50%. Each repeat has its own offspring sample and recorded choice prediction (including uncertainty), without another writing task. Students can revisit runs, collect more, optionally check an RF calculation, and compare the four shape–height groups against earlier runs and the required samples. The report and required experiments must remain unchanged. Optional RF records live separately in the saved session and survive reload. The breeding garden remains available.

After the learner commits and reviews the linked pairing, show **Inside the F1 trihybrid: RrYyTt**: Y and y at corresponding positions on one homologous pair; R–T together and r–t together on the other pair. Both pairs belong to the same F1, with founder origin colors consistent across pairs. Only two chromosome pairs are illustrated. This diagram is never mounted in the undecided linkage puzzle.

The R–T band gap adapts to the RF setting: a readable minimum gap at 0–1%, a substantially larger gap at 49–50%. The preview updates during RF selection; planted experiments retain their own fixed setting. Explicitly label spacing as schematic, not a physical chromosome map or exact conversion to distance. At 50%, independently behaving genes can still be on the same chromosome. Sampling can yield an observed recombinant percentage above 50%; the optional calculation checker evaluates arithmetic from the actual counts, not closeness to the setting.

### Optional recombinant contribution trace — 2026-12-04

Teacher-authorized compact visual, mounted inside the post-discovery chromosome figure and collapsed by default. Three freely selectable panels: (1) four possible shape–height gamete combinations, RT/Rt/rT/rt, with expected shares derived from the RF setting and Rt highlighted; (2) one recombinant chromosome in a gamete carried by pollen, plus y on a separate chromosome; (3) fixed tester egg ryt combines with Ryt to make Rr yy tt, classified as round+short and illustrated as a green round pea. Split circles reinforce two copies in the offspring. Y could have been selected instead; the displayed percentages marginalize over color. Expected shares are not collected counts.

Founder colors remain consistent across chromosome segments, gamete alleles and offspring copies; current parent identity is given by labeled columns. Main diagram highlights the R–T interval: crossing over within it can change their pairing; outside it leaves their pairing unchanged. This is a schematic teaching model, not a full meiosis animation or a historical pea gene map. At RF0, the illustration explicitly says that its recombinant branch is not sampled at that setting.

No required writing, response validation, report mutation, completion state, or generation of actual offspring. Panels can be skipped/revisited and closed. These original SVGs borrow visual relationships from teacher-supplied Khan Academy screenshots (four gamete categories, interval between loci, fixed tester contribution); all organisms and notation remain the pea lesson's.

### Honors prerequisite correction — teacher clarification, 2026-12-04

NONE of the students have been taught crossing over/meiosis before this lesson. Treat recombination as a new concept for all honors students, not optional review of prior meiosis knowledge. A compact explanation of how recombination happens is appropriate; a full treatment of meiosis is out of scope for the one-day lesson. The optional diagram must not rely on unexplained chromosome/chromatid mechanics. Some students will retain partial understanding within the available time; do not add mandatory writing or claim mastery from successful completion. Prior virtual learners disclosed existing genetics knowledge, so their success does not establish that the current sequence teaches this prerequisite from scratch.


### Real-student wording correction — 2026-12-07

Teacher observed one student reach about Cross 3 in roughly15 minutes. The keep/revise checkpoint’s vague “model” and “it” language obscured the requested decision. This is one observation, not a timing or learning validation. Checkpoint and transition now explicitly ask whether to keep/change letter choices (R/r vs W/w; Y/y vs G/g), separately label the proposed allele pairs in each parent, and explain that Cross 3 requires parent allele pairs next. Nearby prediction/debrief selectors use the same dominance wording. Original guesses, uncertainty path, validation, report data and progression behavior are preserved.

### Collection limit and next-step visibility — 2026-12-07

Teacher/TA observation: students keep collecting100 more instead of noticing the unlocked next section. Guided starter tests and Crosses1–3 now stop at300 offspring; required10→100 sequence remains. Limit applies through the shared harvest operation, normal buttons, direct scene targets, and replay; existing larger saved samples are not truncated. Honors RF and custom/open breeding samples remain uncapped.

At100, collection becomes secondary and a gold “Find next step” cue beside collection scrolls/focuses the actual next starter, explanation section, or end-of-experiment checkpoint action. It does not advance or bypass writing/seed saving. Enabled next actions have a persistent gold outline plus three gentle1.6-second pulses; labels stay visible, and app/system reduced motion removes animation. No timed auto-advance.

### Garden controls and debrief answer format — 2026-12-07

Teacher decision: preserve buttons and direct plant interaction, colocating the primary plant/grow/pollinate/collect controls immediately beneath the garden picture. Put tray/results and prediction details after those controls. When a prediction is ready, a return-to-garden link scrolls/focuses the unlocked plant action. Collection focus prefers Find next step once the required sample is complete. No duplicate distant primary controls or gate bypass.

Debrief separates (1) choosing dominance and letter families from (2) typing two shape alleles and two color alleles for each original starter. Explicitly name the original peas, label each input as two alleles, and say the two letters can match or differ. Preserve original guesses and all existing help/uncertainty paths. After submitting a starter model, bring its feedback into view so collapsing the editor cannot hide the explanation introducing the earlier-key trace. No extra required writing.

## Time-bounded custom completion — teacher correction, 2026-12-07

Real tester feedback: one learner recreated Cross1 and could not see why progression was blocked; another used a new-looking wrinkled-yellow parent but reproduced an earlier expected mix. The new-pattern goal remains, but is no longer an absolute report gate.

- Put the goal at investigation entry and a result/finish cue next to collection controls after100 offspring. Examples:75% round/25% wrinkled;75/25 for both shape and color;100% yellow. Other new expected joint distributions also count.75/25 color alone may repeat the yellow starter self-cross.
- Require at least100 offspring and the existing explanation. Allow finishing a repeated pattern with a visible notice that demonstrating a new mix earns more credit. The explicit report button records this continuation path; there is no numerical grading automation.
- Any sampled/documented custom cross with a wrinkled-yellow parent qualifies as the alternative exploration, even if its expected distribution matches a guided cross. It can be the first choice or a safe second attempt; no forced third attempt. Label it accepted exploration, not proof of novelty.
- Report distinguishes new pattern, accepted wrinkled-yellow exploration, and continued repeat. Preserve all earlier tries, counts, predictions and explanations. Prefer genuinely new documented work when present.
- While viewing an unfinished later attempt, request its explanation instead of displaying a completed earlier attempt's lower-credit warning. Navigation back to an existing report preserves the recorded completion path.

This replaces only the earlier custom-pattern hard gate; core lesson, debrief and honors requirements remain.
