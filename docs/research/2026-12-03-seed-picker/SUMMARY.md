# Saved-seed picker findings and final choice

2026-12-03. See [protocol](PROTOCOL.md), [groups trial](groups.md), and [filter trial](filter.md). Both fresh agents used the same synthetic inventory/tasks at 700×850, with frozen application source 92b233e. Only navigation differed. These are two expert-model walkthroughs, not a statistically supported A/B winner or human-learning evidence.

## Observation and decision

Both completed the five tasks with no observed seed/origin selection errors. Both distinguished Cross 2 seeds 2 and 5 as separate individuals without claiming their genotypes match. Saving another same-looking pea preserved both selections. Both ended with Custom cross 1 seed 1 × Cross 2 seed 2.

Groups: all source categories were discoverable, but expanding multiple origins produced vertical travel. Final verification required returning to the top summary and then down to Use these parents.

Filter: the other-origin parent remained in the summary while switching lists. Five Cross 2 rows fit at 700px width; saving a sixth clipped the top summary after scrolling. The short custom list brought summary and final action back together. Accessing the fixture’s harvest disclosure still required a scroll.

Root judgment: use the one-origin-at-a-time filter by default, since compactness is the teacher’s priority and it avoids stacking multiple open lists. Added a sticky selected-parent summary after the frozen trials to address their common verification issue. This refinement received root UI QA, not another novice study. The dev-only study route retains both variants for review; final sticky behavior also applies there, so frozen results must be tied to the recorded commit.

## Full-lesson verification

Root used existing synthetic breeding-collection, not the teacher’s normal session. Cross 1 showed two Auto-saved for later crosses individuals. Saved two additional round-green peas; both stayed separate in the origin catalog alongside the original auto-save. Created a new custom cross using Cross 2 wrinkled-yellow seed 1 and the original wrinkled-green starter; reload preserved the experiment’s parent identities and added saved individuals. Fixture now includes unplanted Custom cross 4.

At 700×850, parent summary remained at top:8px while scrolling and kept both sources visible. At 390×844 there was no horizontal overflow. Temporary viewport restored and tab closed. [Final separate-individual view](distinct-individuals.png) and [sticky summary](final-picker.png) show the final implementation. No browser-storage or hidden-genotype inspection was used in UI testing.

## Identity finding

No genotype matching drives Saved status. Cross 1 automatically saves one actual yellow and green offspring, and the tray contains all earlier batches of that experiment. Either can explain apparently pre-saved peas; the teacher’s exact screen was not inspected, so the particular cause is not asserted. Stable source-relative seed numbers and explicit auto-save/cumulative-tray wording now make the distinction visible.

Five new unit tests cover same-genotype/distinct-ID preservation, provenance grouping, stable numbering independent of save order, legacy/unknown provenance retention, disjoint cross/batch IDs and actual Cross 1 auto-saves. Total: 156 passing tests; production build passes and excludes the synthetic study fixture.
