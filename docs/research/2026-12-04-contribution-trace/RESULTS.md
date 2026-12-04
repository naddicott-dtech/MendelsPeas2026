# Contribution-tracing replacement — results, 2026-12-04

## Implementation

Replaced the broad debrief writing prompt with sequential, color-only contribution checks. Original starter-model checks remain; original guesses and all submitted model attempts remain in the report. The new interaction records pollen/egg possibilities, green-possibility answer, help requests, retries, and each case outcome. No extra writing field. Existing completed written debriefs keep their status/text.

Help opens a worked example and invites a retry. An unsuccessful retry after help can be recorded as still needing help; completion explicitly preserves that uncertainty rather than claiming mastery. A successful trace after help is separately labeled in the report. Reports describe alternative single-copy contributions in words rather than printing a two-letter gamete.

## First fresh trial and resulting iteration

The first no-history agent started at the debrief with supplied earlier experiments. It used the dominance glossary, submitted the correct starter model, used the scripted first trace help, then answered the changed YY case without further help. See fresh-student.md and fresh-transfer.md. Because the first starter submission was already corrected, the initial implementation skipped the old-key trace. The agent only explicitly worked out the old gg self-cross during the follow-up. This revealed incomplete coverage of the earlier uncertainty.

Changed the trace selection to include the recorded Cross 2 green-dominant key even when the starter model was corrected before submission. The new case clearly labels gg as a consequence of the earlier key, not a revealed genotype or a falsely attributed starter submission. A separate regression protects against malformed earlier notation producing an unanswerable check.

## Final fresh focused trial

A second no-history learner agent tested the revised trace sequence. The earlier experiments AND checked RRYy × rryy starter model were supplied setup; this trial does not establish independent genotype inference. Root operated a separate actual IAB tab and relayed visible UI text verbatim; learner chose all responses after the one scripted initial help request. App content remained frozen during this trial. See final-fresh-student.md; screenshot final-student-choices.png.

- Old G=green key, hypothetical yellow gg starter: after the scripted help, chose g only / g only / no green. Said during play: “So my old letter key couldn’t explain those 25 green ones if this parent only had g.”
- Checked Yy starter: without additional help, chose Y or y for each contribution and yes for green. Before feedback, explained that both draws could give y. Initially uncertain why the count should be exactly25; feedback’s equally likely pairings and “about” wording elicited recognition that25 is not guaranteed in every100.
- Different YY seed,1,000 offspring: without help, chose Y only / Y only / no green. Before feedback, explained that neither side has a little y and more offspring cannot put that missing letter into the parent.
- Stopped at first enabled Finish debrief, without polishing. Root clicked Finish afterward to verify completion and next-stage availability. No custom-cross work was performed.

A separate closed-page yy self-cross probe elicited y-only pollen/egg, yy green offspring, and no yellow despite a larger sample. It also correctly explained why the original green-dominant key failed. The agent distinguished application to yy during interview from the old-key explanation and Yy/YY reasoning already expressed during play. See final-fresh-transfer.md.

## Interpretation and limits

Compared with the preceding writing-only trial, the observed contribution reasoning now occurred inside the activity before completion, including a changed case without further help. That is encouraging task-level evidence, not a controlled A/B effect or proof of human learning. Both fresh agents have model pretraining; the final trial supplied the checked genotype. Initial uncertainty-help use was scripted. UI mediation limits navigation/visual findings, and internal understanding cannot be independently measured. The explicit unresolved route still allows completion without a solved check, but transparently records that need for help instead of hiding it behind accepted prose.

## Independent checks

Root used another namespace to submit an old model, revise it, request help, deliberately give a wrong contribution answer, and continue with unresolved status. Completed the other cases and verified the final screen says some checks still need help. Also verified successful recording after the fresh trial. The user’s normal garden session was untouched.

Automated checks:175 tests/9 files pass, including storage/report history and legacy compatibility. Production build passes; DEV study fixture/query paths absent from production bundle. Whitespace check passes. Root viewed the interaction/feedback at1280×720. A viewport request for700×850 did not change observed dimensions; override reset. No claim of narrow-window validation. No hosted deployment.
