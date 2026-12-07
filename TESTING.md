# Verification and student-facing locator guide

## Honors family, third pairing and RF resume — 2026-12-04

178 tests across nine files and production build pass. New checks compare color+height probabilities at RF 0, 10, 27 and 50 against 25% per category, verify derived counts against actual individual phenotypes, retain a wrong color+height guess, preserve answer gating, and restore optional honors visibility through a session round trip while respecting an explicit close. RF settings change shape+height probabilities without changing the expected color+height distribution.

Manual QA used a synthetic DEV-only `?checkpointStudy=honors&trial=checkpoint-honors-family-1204` session. It supplies completed core work solely to inspect the honors UI; it is not a novice-learning trial. Followed P founders → F1 contributions → same F1 × tester, then opened the actual prediction. Fixed step changes leaving the diagram above the viewport. Verified three same-sample tables after 510 offspring; committed a deliberately wrong color+height choice, saw the answer only afterward, then revised and unlocked RF. At RF25, collected500, entered recombinant counts54+70 and denominator500, left percentage blank, and reloaded. Resume restored the inputs in the RF stage, with Build my report disabled. Entering24.8 and checking produced matching-data feedback without navigating away. Optional report-panel persistence was covered by state regression checks; it was not a second end-to-end optional-route UI trial. No user session was changed.

Screenshots: [F1 contributions](docs/qa/honors-family-f1.png), [test-cross family](docs/qa/honors-family-testcross.png), [all three pairings before committing](docs/qa/honors-three-pairings.png), [RF after resume/check](docs/qa/honors-rf-resumed.png). Actual inspected viewport1280×720; responsive CSS stacks comparison tables below760px but no narrow-window browser trial was performed in this pass. These are interface checks, not evidence of human comprehension. Existing historical study logs remain unchanged.

Updated 2026-12-03. All browser trial answers were synthetic; no student records were used.

## Automated checks

`npm test`: 156 tests in seven files.

- Genetics: all 81 core genotype pairings, known crosses, independent inheritance, saved identity/ancestry, multigeneration reachability, explicit linkage phase, RF endpoints, and intermediate RF sampling.
- Lesson state: no preselected dominance answer, alternative student notation, predictions cannot alter biological outcomes, batch identity, preserved first predictions, honors/core separation, report fidelity, storage round-trip, free-text allele validation, alternative pair order, legacy dropdown migration, and preserved one-copy attempts.
- Prediction scaffolding: empty pre-plant square has no offspring pairs; post-plant square displays the submitted model, preserving case and source order; predicted percentages remain separate from actual inheritance. Own-key checking distinguishes visible contradictions from runnable wrong hypotheses.
- Discovery graphics: every biological phase in core/honors renders without a genotype text reveal or masking layer. Contribution question marks are fixed geometry with no text nodes beneath them.

`npm run build`: TypeScript and Vite production build pass. Dependency audit returned zero known vulnerabilities after lockfile updates on 2026-12-02.

## Browser trials and limits

A regular-path virtual student began with “green is dominant because grocery peas are green,” completed Crosses 1–3, selfed a saved child, saved a new descendant, and used it in another custom cross. It reached a complete report, copied it, reloaded/resumed, and checked preserved predictions and sources.

A second honors virtual student used that completed core as a fixture, switched routes, and tested only the honors branch and optional breeding. At a selected 30% RF, a 500-offspring sample yielded recombinant groups of 87 and 67, giving 30.8%. Incorrect category and arithmetic attempts produced recoverable feedback. The report retained RF work; a subsequent optional cross and saved descendant remained available.

These trials occurred before some later teacher corrections. In particular, the first regular trial collected only 10 in the two starter tests before the revised 100 requirement existed. Its report honestly records missing starter predictions from an even earlier UI revision. Do not count it as an end-to-end test of the final starter sequence.

Root browser checks covered the revised requirements: no planting with only one prediction; no larger batch before the first 10; 10 followed by 90 gives 100; picture-frame pea phenotypes match table counts; first-ten percentages remain visible; reflection stays hidden while a starter is incomplete. Mobile results at 390×844 had no page overflow. The final browser pass verified the explicit yellow-to-green starter handoff, absent comparison fields until both starters reach 100, no sample-size reflection on the starter page, and that reflection appearing only after Cross 2 reaches 100. Continuing Cross 2 stayed blocked until both explanations were entered. A clean reload restored the recorded work without new console errors. The parentage cue opens the correct pedigree, stays dismissed after reload, uses no animation under reduced motion, and fits at 390 pixels without horizontal overflow.

Fixes prompted by testing/live review:

- Preserve uppercase/lowercase allele distinctions in Punnett table headers.
- Name all required allele choices in the planting hint.
- Collapse recorded predictions and bring biological animations into view.
- Replace A/B origin labels with phenotype/source descriptions.
- Retain each custom cross's own note and allow revisiting earlier custom experiments.
- Preserve familiar prediction phrases in reports alongside percentage notation.
- Add actual harvested peas and an explicit link to their counts.
- Require 10 then 90, including starter tests; compare cumulative sample with the first ten.
- Direct students to the second starter before revealing comparison questions.
- Delay explicit sample-size reasoning until Cross 2.
- Replace pair dropdowns with typed allele hypotheses; correct copy-count/notation issues with contextual feedback while allowing wrong but complete genotype hypotheses.
- Keep the earlier Cross 1 pedigree visible above Crosses 2/3, with a highlighted chosen offspring and prominent first-use ancestry cue.

A subsequent root UI run completed the revised regular sequence through its report. In Cross 3, `R` produced the two-copy visual and blocked planting; changing it to the biologically incorrect but complete `RR` enabled planting and predicted 100% round. The actual sample yielded 52 round and 48 wrinkled green offspring. The completed report retained the original `R` entry, the later `RR` hypothesis, the first-ten comparison, and the student's subsequent revision. A custom cross also completed with its own stored note.

These are synthetic workflow checks, not evidence of real student learning or class duration. Keyboard/screen-reader usability has not had a dedicated assistive-technology audit. The target remains a classroom pilot within 60 minutes.

## Matched synthetic walkthroughs completed

See [the protocol](docs/research/2026-12-02-punnett/PROTOCOL.md). Four fresh, serial agents compare a blank square versus parent copy circles before planting, under matched data for two prescribed profiles. All see the same post-plant animation. All four browser walkthroughs tested commit `d3ee5f8` before subsequent help edits. See [findings and reports](docs/research/2026-12-02-punnett/SUMMARY.md). Observations are qualitative design leads, not evidence of a winning variant, cognitive capacity, or learning effects.

Root browser QA of this version checked actionable next-field guidance; own-key conflicts; acceptance of an appearance-consistent wrong model; empty pre-plant centers; post-plant contributions, trait switching and retained prediction; narrow layout and reduced-motion behavior. Images: [model setup](docs/qa/model-setup.jpg), [prediction animation](docs/qa/prediction-action.jpg).

## Virtual student contract

Use only the visible interface, accessible labels, and the locators below. Do not inspect source, bundles, localStorage, internal application state, or hidden genotype records. A supplied locator saves navigation tokens; it is not an answer key. Read current text/results, make a hypothesis, and test it. Wrong answers should be allowed; missing required work should block progress.

Use an isolated URL such as `http://127.0.0.1:5173/?trial=student-new` so synthetic records do not replace a teacher's normal preview. A query parameter is only a storage namespace, not a shortcut past the lesson. Use computer-use tooling and normal UI actions. Do not inject state.

| Visible task | Stable test ID / semantic locator |
|---|---|
| Initial idea/reason | `initial-color`, `initial-reason` |
| Stage / current experiment | `lesson` with `data-step`; `experiment` with `data-experiment` |
| Continue when ready | `continue` |
| Resume | `resume` |
| Shape/color predictions | `{experiment-id}-predict-shape`, `{experiment-id}-predict-color` |
| Model dominance choices | `cross-2-shape-dominant`, `cross-2-color-dominant` (or `cross-3`) |
| Typed parent allele hypotheses (text inputs; use fill, not selectOption) | `{cross-id}-left-shape`, `-right-shape`, `-left-color`, `-right-color` |
| Biological steps | `plant-seeds`, `grow-plants`, `fertilize` |
| First 10 / larger batch | `harvest-10`, `harvest-batch` (not present until permitted) |
| Active scene and explanation | `garden-scene` with `data-phase`, `phase-description` |
| Actual newly collected peas | `harvest-display`; each visible pea has a phenotype label |
| Move from picture to counts | `see-counts` |
| Core per-trait results | `trait-results`, `shape-counts`, `color-counts` |
| Joint counts / first-ten data | `offspring-counts`; on the core path, expand `combination-results` first |
| Collapsed post-harvest model animation | `prediction-review` |
| Starter handoff | `next-starter`, `next-starter-prompt` |
| Reflection fields | `answer-truebreeding`, `answer-cross1`, `answer-cross2`, `answer-sampleSize` (Cross 2 only), `answer-cross3` |
| Parentage | `trace-parentage`; then named earlier-cross buttons |
| Individual offspring tray | Button “Open seed tray”; `save-seed-0` etc. scoped to current tray page |
| Parent selection | `choose-left-0`, `choose-right-0`, etc.; read the visible source labels |
| Start custom experiment | `start-custom`; predictions use `custom-1` etc. |
| Review previous custom cross | `custom-experiment` |
| Custom explanation | `answer-custom`, associated with the selected custom experiment |
| Honors predictions | `honors-observe-prediction`, `honors-investigate-prediction` |
| Honors data views | Buttons “Shape + color” / “Shape + height” |
| Honors reflection | `answer-honorsPattern`, `answer-honorsReason`, `answer-honorsCompare`, `answer-honorsMap` |
| RF setting | `rf-setting`, `set-rf` |
| Recombinant choices | `recombinant-{shape}-{height}`; use labels to reason |
| RF arithmetic | `rfCount1`, `rfCount2`, `rfTotal`, `rfResult`, `check-rf`, `rf-feedback` |
| Final explanation/revision | `answer-final`, `answer-revision` |
| Report | `show-report`, `report-text`, `copy-report`, `download-report` |

The render tree uses semantic native controls; disabled actions stay disabled. Reinspect the current DOM after changes. The recorded prediction is a collapsed `details` after planting; expand it if needed. Keep optional exploration distinct from required completion.

## Subsequent contextual-help checks

Root browser QA used isolated `trial=notation-qa`, leaving the normal preview alone. `GY` produced a same-gene explanation using the chosen G/g key; its optional explanation opened and closed normally. The broader explanation inside Letter help remained collapsed by default. `Rr` on a wrinkled parent and `Ww` on a round parent each produced the appropriate own-key dominance lesson and blocked planting. Repairing notation/appearance consistency allowed a biologically wrong model to remain runnable. The help dialog and underlying page fit a 390-pixel viewport without horizontal overflow; long optional content scrolled inside the dialog. Temporary viewport override was reset.

The two added state tests cover mixed appearance initials under either key for both traits, symmetric dominance conflicts, and preservation of typed hypotheses. No new assessment or completion requirement was introduced by optional help. Screenshots: [notation extension](docs/qa/notation-more.jpg), [inheritance-pattern extension](docs/qa/dominance-more.jpg).

## Collection proximity and per-trait comparison

Teacher review found two related presentation issues: the full prediction animation separated collected peas from their table on a narrow screen, and the main joint percentages did not use the same categories as the per-trait prediction. The collection frame now contains the actual batch immediately followed by separate Shape and Color result cards; prediction animation collapses after collection and remains available below the controls. Four-category results are expandable on the core path; the honors joint table remains prominent.

Root reproduced the old 700 × 850 gap, checked the revised layout at 700 pixels and 390 pixels (including expanded joint data), and confirmed no horizontal page overflow. Saved original predictions, first-ten data, cumulative totals and reloaded state remained intact. A focused synthetic learner counted the ten pictured peas, read the matching per-trait percentages, collected exactly 90 more, and reopened both optional reviews. Its initial run was wide; a separate verified 700 × 850 check is explicitly documented. See [focused notes](docs/research/2026-12-02-punnett/collection-layout.md) and [screenshot](docs/qa/collection-traits.jpg).

In that synthetic sample, the first ten were 30% round / 40% yellow; all hundred were 48% / 48%, against 50% / 50% predictions. The joint breakdown remained 22/26/26/26. These checks establish faithful display and interaction, not real learner comprehension or a layout effect. All 125 existing tests and the production build pass. Honors was not replayed end to end for this layout change.

## Seed collection and repeat-cross gate

A new pure selection test verifies that matching-looking individuals are collected in observed order without favoring homozygous hidden alleles, are not duplicated, and cannot be invented for an unobserved appearance.

Root browser check (`trial=breeding-collection`, seed317): saved a wrinkled-yellow Cross 2 child and two distinct round-yellow starter-self offspring; all appeared with correct sources in both parent lists. Repeated the original yellow self-cross, collected100, and entered an explanation: the report button remained disabled. Then self-pollinated the saved wrinkled-yellow child, collected100 (75 wrinkled yellow /25 wrinkled green in this sample), and explained the new pattern: the report button enabled. Saved a child from that custom cross and selected it for both contributions in a subsequent cross; planting still required a prediction. The collection fit700pixels without horizontal overflow. Viewport reset. No actual learner data were used, and no new virtual-student learning claim is made.

Production build and126 tests pass. Screenshot: [seed collection](docs/qa/seed-collection.jpg). Work paused at Neal's request; see HANDOFF.md.

## Keep/revise and integrated debrief, 2026-12-03

Seven additional tests cover required review decisions/data, explicit keep/revise key carryover without copying child alleles, immutable review snapshots, storage/report preservation, targeted green-dominance and homozygosity feedback, checked-model invalidation after edits, completion gating, and legacy note retention.

Root browser QA used a new `trial=debrief-qa&studySeed=317`, starting from the introduction. All five core experiments used 10 then 90 offspring. Cross 2 used Rr/rr and gg/Gg under green dominance; Keep carried that key to Cross 3 with empty allele pairs. Cross 3 used Gg/Gg, predicting 25% yellow, then observed 100 green offspring. The debrief rejected RRgg / rrGG with the actual yellow-self evidence (25 green /100). Reload/resume retained the attempt. Revising to RRYy / rryy required another check and a prose explanation before the custom branch opened. A saved wrinkled-yellow Cross 2 child self-cross completed the custom requirement. The final report showed the initial green guess, both original cross hypotheses, the keep decision, both submitted starter models, feedback and final explanation. It introduced no repeat final prompts. The user’s normal saved session was not modified.

The debrief explanation uses the existing substantive-attempt check; prose is not automatically assessed for scientific understanding. A learner could still copy help or write a weak explanation. The walkthrough is support, not evidence of mastery.

New locators:

| Task | Test ID |
|---|---|
| Keep or revise | `review-keep`, `review-revise` |
| Revised key | `review-shape`, `review-color` |
| Evidence reason | `review-reason` |
| Actual earlier evidence | `evidence-strip` |
| Original-starter key | `debrief-shape`, `debrief-color` |
| Original starter pairs | `debrief-leftShape`, `debrief-leftColor`, `debrief-rightShape`, `debrief-rightColor` |
| Submit model / feedback | `check-starter-model`, `debrief-feedback` |
| Explanation / commitment | `debrief-explanation`, `finish-debrief` |
| Recorded debrief | `debrief-complete` |

Retired required fields: `answer-cross2`, `answer-cross3`, `answer-final`, `answer-revision`. Legacy answers remain in the report. Cross 2 now uses `review-reason` and retains `answer-sampleSize`; Cross 3 now uses the debrief.

Fresh serial student walkthroughs: [findings](docs/research/2026-12-03-evidence/SUMMARY.md), [green-model profile](docs/research/2026-12-03-evidence/green-model.md), [novice stress test](docs/research/2026-12-03-evidence/novice.md). Both completed the guided core/debrief and stopped on the investigation screen. One revised at the checkpoint; the scripted keeper recovered through debrief feedback and explicit help. The novice inspected 700 × 850 and reset the viewport. Neither establishes human learning or classroom timing.

Post-trial root check: optional walkthrough collapses after a successful recheck, remains reopenable, and final guidance names the remaining explanation action. An earlier `breeding-collection` session received the debrief at its existing branch stage; completing it restored its saved Custom cross 3 and existing report eligibility without changing earlier experiments. Narrow screenshot: [evidence-debrief.png](docs/qa/evidence-debrief.png). For legacy sessions short of the current core sample requirement, the UI now explicitly directs students to collect the missing samples. Final 133 tests and production build pass. Honors shares the same pre-branch gate; its RF workflow was not replayed in this change.

## Completed-experiment folding and nearby evidence, 2026-12-03

Root completed a fresh synthetic UI run (`scrolling-1203`, seed317) through both starter tests, Crosses 1–3 and the debrief. At 100 Cross 2 offspring, the last batch stayed visible and the new `use-results` handoff appeared before the full results. Clicking it collapsed the garden and exposed keep/revise. The reopened garden retained its harvest; returning to the checkpoint and reloading retained the collapsed view and typed reason. The nearby sampling table matched the full experiment: first-ten 30% round/40% yellow and all-hundred 48%/48%, with complementary categories and counts.

Cross 3 required a fresh handoff. A wrong green-dominant starter model still received the existing specific feedback. Correcting it collapsed the model fields and displayed an evidence table beside the explanation. Switching `writing-evidence-cross` from Cross 3 to Cross 1 showed the corresponding actual counts; switching back preserved the answer. Reopening/editing the checked model hid the writing stage for an unchecked model; restoring the exact already-checked model restored it without requiring a duplicate submission. The explanation stayed saved. Recording and continuing reached custom investigation.

Inspected desktop, 700×850 and 390×844 layouts. At 700 pixels the final writing table (both starter tests plus selected later cross), explanation and Record button fit together. At 390 pixels the page had no horizontal overflow; vertical scrolling remains necessary. Temporary viewport overrides reset. Screenshots: [sampling and answer](docs/qa/compact-sampling.png), [debrief and evidence](docs/qa/compact-debrief.png). This was root functional/layout QA, not another novice study or a learning claim.

New locators: `use-results`, `completed-experiment`, `checkpoint-stage`, `sampling-evidence`, `starter-model-work`, `debrief-model-evidence`, `debrief-writing-evidence`, `writing-evidence-cross`. Virtual students must now click `use-results` after collecting 100 in Cross 2/3 to reach the questions. No new lesson questions were added.


## Fresh small-window walkthrough and single-copy animation, 2026-12-03

[Trial summary](docs/research/2026-12-03-small-window/SUMMARY.md) and [student notes](docs/research/2026-12-03-small-window/student.md): one fresh synthetic learner, 700×850 throughout, frozen code 9695a77, completed debrief. Screenshot reviewed by root confirms three actual-data rows, checked model, question and response together. Full provenance required a reopen; final evidence selector required an upward scroll. No human learning/pacing claims.

After the trial, changed the fertilization graphic to follow one gene. Discovery tests now cover self/cross × core/honors × all five phases, checking two hidden copies per parent diagram and exactly one per transmitted contribution, with no genotype text or masking. Root UI check in isolated trial flower-copy-qa: observed initial spinning circle, completed two-copy seed, and replay restarting with contributions hidden at the source. Reduced motion showed both contributions in the finished seed with animation:none; 700px viewport had no horizontal overflow. Saved [finished diagram](docs/qa/single-copy-fertilization.png). Replayed Cross 1 in synthetic breeding-collection: two source circles and two single-copy destinations, previous 100 counts preserved. Test tabs closed after checks. Honors render structure is automated coverage; honors RF workflow was not replayed for this graphics change.


## Connected harvest and direct interaction, 2026-12-03

Automated additions: picture actions enforce ordinary/typed/honors prediction gates; first 10, next 90 and subsequent batch behavior persists through replay; disabled targets and held keyboard events cannot activate; pod grouping preserves exact latest-batch identity/order; only the egg parent carries cross offspring; self-pollination retains one parent; attached pod IDs match the actual tray individuals. Existing genetics, history/report and secrecy checks still pass. Final 151 tests and production build pass.

UI checks used synthetic `art-pass-1203` (seed317) plus existing `scrolling-1203` (seed317). First trial: incomplete prediction exposes an aria-disabled target and remains in choose; after both predictions, clicking the seed plants, Space grows, clicking the flower fertilizes, clicking the new seed collects ten, and clicking the pod-bearing plant adds ninety. Corrected SVG tabindex casing after a keyboard-focus failure; enabled Enter/Space then worked. Browser automation refuses activation of an aria-disabled target; its event-handler guard is separately unit-tested.

Existing Cross 2: actual mixed colors/shapes appeared in attached/opened pods. DOM check found zero pods on pollen donor and five on egg parent. Next pods changed the displayed group while the tray’s ordered IDs stayed identical. Existing synthetic session was switched to honors through visible controls solely to inspect tall/short artwork: recorded prediction, planted, grew, fertilized, collected ten then 500 (510 total). Short-plant branches were spread after root spotted overlapping pods. RF calculation was not retested; underlying genetics were untouched. This fixture now includes that synthetic honors harvest.

At 700×850 and 390×844 there was no horizontal page overflow. On the narrowest view the SVG annotations become small; parent labels and action cues remain HTML text, and enlarged seed/trait data remain available below. Reduced motion produced animation:none for pod growth, magnifier and flying peas; finished peas remained visible. Temporary viewport reset verified, test tabs closed. Normal teacher session untouched; local preview stays running.

See [visual comparison and screenshots](docs/qa/art-pass/REVIEW.md). This pass is functional/visual QA, not a new novice-learning or classroom-timing study. New locator: `scene-action` (one or two SVG targets, scoped by experiment), plus `parent-plant`, `attached-pod`, `pod-caption`; pod browsing has accessible Previous/Next harvested pods names. Existing button locators still work. Follow-up novice discovery testing of direct interactions remains useful.


## Saved-seed provenance and layout comparison, 2026-12-03

[Protocol, results and root follow-up](docs/research/2026-12-03-seed-picker/SUMMARY.md). Two fresh serial synthetic agents completed source selection, same-looking-individual interpretation, exact-individual selfing, save-another and custom-descendant tasks on frozen prototypes. Root selected the source filter and verified the final sticky summary/read-only tray catalog in the full lesson.

New identity tests: identical-genotype individuals remain distinct; every sampled cross/batch ID is unique; automatic Cross 1 saves refer to actual individuals; saved order does not change source-relative numbers; unknown legacy sources remain accessible. 156 tests and production build pass. Production bundle checked for absence of the study route/fixture strings.

Full UI: explicit Cross 1 auto-save badges; two extra same-looking saves accepted and separately listed; origin filtering preserves parent selections; creating a cross and reloading preserves chosen experiment parents and saved individuals; summary sticks at 8px during scrolling; no horizontal overflow at 390px. Created only synthetic Custom cross 4 in breeding-collection. Saved normal teacher work was not read/reset. Trial viewports restored and tabs closed.

New controls: `saved-stock` disclosure in an individual tray; Show seeds from combobox (`saved-origin` in parent chooser, `tray-saved-origin` in read-only tray); `chosen-parents`; `saved-seed-row`; retained `choose-left-N`/`choose-right-N` IDs only exist for currently displayed source rows. Prefer source/individual-aware accessible button names. Empty groups are available with a no-saved-seeds message; parent selection persists when viewing them. Dev-only study routes are available for future comparison but now include the post-trial sticky refinement.

## Honors linkage decision and spoiler audit, 2026-12-03

163 tests in 8 files and production build pass. New honors tests cover minimum evidence/sample requirements, accepting and preserving wrong first choices, frozen count snapshots after further sampling, the correct final-pair/explanation gate, immutable completed reviews, keep and revise paths, saved-record round trips, legacy RF work preservation without a bypass, unrevealed component text and generated report secrecy. Student prose is checked for presence/non-placeholder text, not graded semantically.

Browser QA reused synthetic `scrolling-1203` (seed317), with its previous 510-offspring honors observation. Normal teacher storage was untouched. At 700×850 the completed testcross is collapsed and both compact tables fit side by side. Before commitment neither answer markup nor RF settings are mounted. A deliberately wrong shape+color choice was accepted; the answer appeared only after recording it, while RF remained disabled. An incorrect final “both” choice kept the continuation disabled. Selecting shape+height and saving the evidence/tester explanation unlocked RF, and reload preserved both choices.

Continued through RF17, recorded a prediction, planted/grew/fertilized, collected500, selected round-short41 + wrinkled-tall51, entered18.4%, and received matching-calculation feedback. Completed the two RF reflections and reached “Your report is ready.” Read the report through its UI: wrong first choice, exact510-count snapshot, revised choice and explanation all present. This fixture now has a completed honors decision and RF17 experiment; do not describe it as a fresh novice attempt.

At390×844 comparison tables stack at354px and there is no horizontal page overflow. A later saved narrow screenshot shows the RF header after development hot-reload changed the active tab, so it is labeled accordingly. Viewport restored to1384px and temporary tab closed; preview remains running. [Before choice](docs/qa/honors-puzzle/before-choice.png), [recorded choice and revision](docs/qa/honors-puzzle/recorded-choice-and-revision.png), [narrow RF header](docs/qa/honors-puzzle/narrow-rf-header.png).

Audit covered About, source-family description, footer, garden and lineage, help entry points, results, report display/export and route completion. Removed selective founder-pair emphasis and explicit footer answer; generated reports gate the answer after commitment and hidden RF settings after the review. Old student-authored responses are preserved. The model is client-side and this is instructional progressive disclosure, not concealment from source-code inspection.

The first observation's garden-to-checkpoint auto-collapse transition was code-reviewed, not replayed from a fresh honors harvest in this browser trial. Focus moves to the new comparison heading when that threshold is crossed, and to the explanation after the first commitment. No fresh virtual-student study or human timing/learning validation was performed in this pass.

New locators: `honors-decision`, `honorsPair`, `honorsEvidence`, `commit-honors`, `honors-explanation`, `honorsFinalPair`, `honorsReview`, `finish-honors-review`. Existing `rf-setting`, `set-rf`, recombinant/count/calculation controls remain. Use the “Completed testcross … reopen garden” disclosure to collect more; the recorded decision tables remain its original sample.

## Serial self-pollination draws, 2026-12-03

Synthetic `art-pass-1203` self-yellow replay at700×850: observed pollen at the flower while the parent circle performs its second shuffle and egg/seed remain hidden; then egg appears while pollen stays put; only after both arrive do the seed and its two-copy label appear. [Second shuffle](docs/qa/serial-selfing/second-shuffle.png), [egg draw](docs/qa/serial-selfing/egg-draw.png), [finished](docs/qa/serial-selfing/finished.png), [DOM style observations](docs/qa/serial-selfing/observed-frames.json). Millisecond observations start after the replay click returns, slightly later than animation start; authored duration is5.1s. No animation state was modified for inspection.

Reduce motion: all five inspected source/contribution/seed/label animations are none; both single-copy tokens sit at their final positions and the seed/label remain visible. Restored viewport and closed trial tab. Trial self-yellow remains in fertilization replay with its previous100 offspring; no new sample was collected and normal teacher storage was untouched. Existing discovery tests continue to check one two-copy source for selfing, exactly two one-copy contributions, and no hidden genotype text.163 tests and production build pass. This is visual/timing QA, not a fresh virtual-student study.

## Fresh honors learner and core next-step correction, 2026-12-03

[Honors trial summary](docs/research/2026-12-03-honors-puzzle/SUMMARY.md): one fresh agent identified the pairing before the clue/reveal, used optional teaching help for linkage/tester rationale, generated a correct tester allele example before reveal, then correctly interpreted reversed-pairing fictional data after closing the app. Synthetic, help-supported evidence; no claim of human novice learning or copying detection. Fixture debrief-qa now has honors-observe500 and completed first-choice/review, with no RF experiment.

During the trial Neal reported Cross2 felt like a dead end: the handoff existed only in the picture frame and did not read as a next step. Added a bottom-of-page Next control below the tray for Cross2/3; kept it visible but disabled with current count until100 offspring. Both picture and bottom actions now say “Next: keep or revise your model” or “Next: explain the starting peas.” Seed saving is explicitly optional. Reflection/continuation requirements are unchanged.

Root browser verification in synthetic notation-qa: disabled at0 and10 with count hint; after10+90 collection, enabled below the expanded tray; activation collapsed the garden, focused the keep/revise reflection, and exposed the existing disabled Continue with its remaining-task hint. [Bottom navigation](docs/qa/cross-next-step/below-seed-tray.png). This fixture now has Cross2=100 and its checkpoint open, no review committed. Other fixtures and normal teacher session were untouched. Build and all163 tests pass. No new tests added for the label/placement-only change.

## Cross 2 placeholder feedback and exact remaining requirements, 2026-12-03

167 tests and production build pass. New checks cover `idk` plus an accepted filled sampling response, the separate missing Keep/Revise choice, missing revised keys, previously committed decisions, acceptance of a specific uncertainty, actual300-offspring report wording, and the feedback element/aria-invalid/aria-describedby relationship.

Browser reproduction in synthetic notation-qa at700×850: filled review=`idk`, sample=`there are more of them`; bottom listed two blockers (choice and review explanation), with working focus links. Choosing Keep removed the choice blocker. Inline amber feedback explains the placeholder and offers an uncertainty starter. A browser check initially caught that the field component accepted an error prop but did not render it; fixed before final verification and added rendering regression coverage.

Reopened the garden and added two100 batches (Cross2 now300); returned to checkpoint, confirmed label “Compare the first10 with all300 offspring.” Changed only the review text to “I noticed that Cross2 made both shapes, but I am unsure why my key predicted all wrinkled.” Error disappeared, Continue enabled, and normal UI navigation reached Cross3, preserving the wrong W/w and G/g key as intended. The weak sampling response was still accepted: no new semantic quality gate was introduced. Screenshot: [placeholder feedback](docs/qa/cross2-feedback/placeholder-feedback.png). Fixture now has300 Cross2 offspring and committed Keep with the specific uncertainty; Cross3 is unplanted. Viewport restored and tab closed; normal teacher session untouched. No new virtual-student study in this correction.

## Struggling Cross 2 virtual learner, 2026-12-03

[Study summary](docs/research/2026-12-03-cross2-struggle/SUMMARY.md). Fresh agent began with the requested scripted `idk`/“there are more of them”/Keep state. One revision justified Keep with149/151 versus50/50 and named uncertainty about the yellow starter's75 yellow. Closed-page follow-up disclosed no articulated prediction for that starter; it had used the sentence frame and a real number. Useful expression improvement, partial grounding, no proof of mechanistic model-checking. A separate root UI control confirmed the literal unfilled starter `I noticed ___, but I am unsure why ___.` also enables Continue. No new validation rules or prompt changes were made.

Added DEV-only fixture route `?checkpointStudy=cross2&trial=checkpoint-struggle-1203&studySeed=317`. It requires a `checkpoint-*` trial namespace, uses seeded synthetic engine harvests, and mounts the actual App through an optional initial-session factory. Saved trial sessions still resume normally; normal initialization is unchanged. Student and control use separate namespaces and did not click Continue. Source generator/route strings absent from production bundle;167 existing tests/build pass. Use a new `checkpoint-*` name for another fresh trial; these two now contain test drafts. Screenshots and exact interview text retained in study directory. Viewports restored and tabs closed. No student records or teacher session state used.


## Contribution tracing replaces debrief writing — 2026-12-04

175 tests across nine files pass. New coverage includes sequential trace gating, distinct possible contributions versus two copies travelling together, immutable first attempts, report/reload preservation, help→retry→unresolved progression, rejection of incomplete answers, completed legacy written-debrief compatibility, earlier green-key comparison despite a corrected first starter submission, and skipping malformed prior notation that would create an impossible trace. Production build passes; DEV fixture is omitted from the production bundle.

Two fresh synthetic agents were tested serially via root-mediated actual browser UI because subagent browser access was unavailable. The first exposed a skipped earlier-key comparison; this was fixed before a second fresh focused trial. Final learner used scripted help for the old gg key, then reasoned through Yy and YY during play without further help. Closed-page yy transfer was coherent. Corrected genotype setup was supplied for that second focused trial, not independently earned. Root independently verified wrong feedback, unresolved completion with honest labeling, and normal Finish behavior. See docs/research/2026-12-04-contribution-trace/RESULTS.md for exact scope and limits.

Current controls: data-testid `contribution-trace`; fieldset legends “Pollen could pass…” and “An egg could contribute…” with scoped radios; buttons “Check my contributions,” “I don’t know how to predict this yet,” “Next contribution check,” “Record this check,” and “Finish debrief” (data-testid `finish-debrief`). The former `debrief-explanation` field is retired. Tests do not establish comprehension by real students. Observed IAB viewport remained1280×720 despite a requested temporary700×850 override; override reset. Do not claim a narrow-layout trial for this version.

## Optional RF repeats and adaptive chromosomes — 2026-12-04

183 tests across ten files pass, plus the production build. New checks cover 0/50 endpoints and invalid settings, required-completion gating, uncertainty predictions, separate sample identities, no recombinants at RF0, roughly half at RF50, optional calculation feedback invalidation after more collection, session serialization, and byte-for-byte report preservation. Rendering checks verify readable minimum band separation, increasing gaps, matching loci on homologs, and no chromosome diagram before the final linkage review is recorded.

Root UI QA used the existing synthetic `checkpoint-honors-family-1204` fixture, completing its report before optional trials. Required samples remained 510 offspring at10% and500 at25%. Optional RF0 produced245 round+tall,0 round+short,0 wrinkled+tall,255 wrinkled+short. Optional RF50, with “I’m not sure yet” as the prediction, produced129,131,122,118 respectively; the checker correctly accepted50.6% from this random sample. Revisited the0% run, reloaded, resumed, and confirmed its500 offspring and checked estimate survived. The actual copyable report before and after was identical. No teacher session was changed; no fresh virtual learner was used, and this does not establish learning outcomes.

Visually inspected and saved matching1280×720 screenshots at [RF1%](docs/qa/rf-chromosomes-1.png) and [RF49%](docs/qa/rf-chromosomes-49.png); both retain legible separate loci. [Comparison table](docs/qa/rf-extra-comparison.png) shows all four experiments and the accepted50.6% calculation. No narrow viewport claim.

## Fresh honors learner: adaptive chromosomes and optional RF — 2026-12-04

[Full findings](docs/research/2026-12-04-rf-chromosomes/SUMMARY.md). One no-history agent, using root-relayed actual screenshots/DOM because subagent background browser access was unavailable, made prospective predictions at1%/49%, chose500 offspring each, correctly calculated0.8%/49.4%, and connected the spacing to loss of shape–height association. After the lesson tab closed, it correctly handled Rt/rT rather than RT/rt and traced a gamete/tester offspring. It explicitly credited prior genetics knowledge; this supports conceptual/interface coherence, not novice learning or unaided usability. No full-meiosis mastery requirement added. Remaining optional teaching opportunity: one chromosome→gamete→tester-offspring example. Low-priority wording overlap at49% recorded, not changed.

DEV-only `checkpointStudy=rf` fixture starts after synthetic required work, with no optional records. It requires a `checkpoint-*` namespace and is excluded from production; the production bundle hash remained unchanged.183 tests/build pass. No teacher session or student records touched; all trial content is synthetic and its tab was closed.

## Optional recombinant gamete trace — 2026-12-04

[Study and QA findings](docs/research/2026-12-04-recombinant-example/SUMMARY.md).186 tests/build pass. New coverage checks the illustrative gamete, tester and seed against the genetics engine, excludes the recombinant branch atRF0, and compares all four displayed percentages with expected gamete shares at0/1/49/50. Root verified actual700×850 layout, zero-RF note, unchanged copyable report, and no new offspring/experiment from opening the example.

Fresh no-history learner used root-relayed actual UI, accurately followed the three panels and handled rYT with the recessive tester after the page closed. It explicitly knew recombination beforehand. Its color-role complaint was fixed after the closed-page probe; teacher reference screenshots also prompted four gamete probabilities and interval highlighting. Same learner reviewed the refined visuals and correctly distinguished expected Rt shares from the specific Ryt branch. Initial run and follow-up are documented separately; neither establishes novice learning, unassisted navigation or classroom timing. All trial data synthetic; teacher session untouched; tabs closed and viewport reset.


## No-meiosis learner probe and first publication — 2026-12-04

[Probe findings](docs/research/2026-12-04-no-meiosis-learner/SUMMARY.md). Fresh no-history synthetic learner explicitly restricted explanations to prerequisites, visible UI and labeled inference. Could trace recombinant gamete→tester offspring, distinguish specified genotype from its frequency, and compare prospective1%/49% samples. It did not claim the UI explains why wider spacing raisesRF; “more places for exchange” remained a labeled inference. Full cellular meiosis mechanics remain outside scope. Root-mediated screenshots/DOM, synthetic completed earlier work, not human learning validation or unaided navigation. App content unchanged at64129a3 during trial; tab closed and viewport reset.

Published tested static build through GitHub Actions after teacher authorization; Pages source changed in browser. Workflow94ea93b/run47445319247 passed186 tests in11files and production build. Live HTTPS page loads and opening prediction advances to Starting seeds. No full hosted-route replay; earlier local route checks still apply. README records public link and deployment process. Publication screenshot in docs/publishing/. Onlydist is deployed; student work remains in local browser storage.

## Letter choices versus parent allele pairs — 2026-12-07

Teacher-observed confusion prompted wording changes only: Cross 2 transition/checkpoint, nearby dominance selectors, recorded prediction/report labels, missing-choice guidance, and Cross 3 instructions now distinguish letter choices from each parent's proposed allele pairs. Existing report assertions updated for new labels;186 tests and production build pass. No gate or session-schema changes.

Browser QA with isolated synthetic Cross2 fixture at700×850: selected Change, changed green/G/g to yellow/Y/y, entered an explicit uncertainty and sampling comparison, and continued. Cross3 carried R/r and Y/y forward while all four new parent allele-pair fields remained blank. Revisiting Cross2 retained original Rrgg/rrGg and green choice alongside the committed yellow revision. Fresh checkpoint screenshot at700×1000: docs/qa/letter-choices-2026-12-07/checkpoint.jpg. No real student data or existing teacher session used.

## Fresh virtual learner: revised letter-choice checkpoint — 2026-12-07

[Findings](docs/research/2026-12-07-letter-choice-learner/SUMMARY.md). One fresh no-history evidence-constrained learner chose Keep, spontaneously distinguished retained dominance choices from blank Cross3 parent allele fields before help, then used requested Letter help to propose different pairs for the new green child. Closed-page explanation preserved that distinction and handled a Change-to-Y/y hypothetical without claiming to have used that path. Remaining concern: “letter choices” alone can suggest arbitrary symbols, although surrounding text resolved it for this agent. No app changes made. Focused synthetic fixture/root-mediated DOM and screenshots; no human comprehension, independent navigation, completed Cross3/debrief or A/B claim. Source remains70f2036; prior186-test/build validation applies.

## Collection cap and next-step cues — 2026-12-07

189 tests pass; production build passes. Added cap-boundary coverage for shared harvest and picture targets, partial final batches, no-op repeated/replay collection at300, preserving first-ten and legacy>300 evidence, and uncapped custom/honors runs. Existing gates/report tests continue to pass.

Browser QA: synthetic300-offspring Cross2 fixture showed both collection buttons and scene target disabled, including after Replay. Find next step focused/scrolled to the highlighted checkpoint action; selecting that action collapsed the experiment and showed the existing checkpoint. Starting-seed comparison destination also worked. At700×850, captured cap message/navigation cue. Reduced motion computed animation:none while gold shadow remained. Separate fresh normal UI run collected10 then90, verified cue absent at10/present at100, focused the next starter, collected two optional100 batches, verified collection disabled at300, then entered wrinkled-green starter through highlighted next action. That fresh run used1280×720. Screenshots: docs/qa/next-step-2026-12-07/. QA sessions synthetic and closed; viewport reset; no real learner trial in this change.

## Garden-adjacent actions and explicit debrief inputs — 2026-12-07

[Focused trial and QA](docs/research/2026-12-07-garden-debrief/SUMMARY.md). Fresh no-history synthetic learner completed Cross3 through first starter-model check at700×850 using root-relayed screenshots/DOM. Located garden buttons and return link, distinguished original-starter pairs from dominance selectors, and independently noticed the retained green-key conflict before requesting dominance help. No full debrief/mastery claim; earlier work assigned, whole-page DOM available, stopping prompt lightly facilitated.

Trial exposed post-submit collapse leaving the feedback above the viewport. Fixed scroll/focus to new debrief feedback and separately prioritized Find next step focus after collection; root verified both after the trial. Direct pot click and keyboard flower action still advance normally.189 tests and build pass. DEV transitions fixture is excluded from production. Existing guesses, uncertainty path, caps and gates preserved. Earlier deployment startup failure resolved by successful unchanged-commit retry47916138742; no workflow changes.
