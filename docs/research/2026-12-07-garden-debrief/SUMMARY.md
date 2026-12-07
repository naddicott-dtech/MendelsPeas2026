# Garden actions and debrief inputs — 2026-12-07

## Changes tested
Main experiment buttons now sit immediately under the garden SVG, before the harvest tray/results and prediction details. Direct pot/flower/plant targets remain equivalent controls. Completing a prediction offers a return-to-garden link. Debrief labels distinguish choosing dominance/letter families from giving each original starter two alleles for shape and two for color; no new writing or biological correctness gate.

## Fresh synthetic learner findings
One no-history agent at a measured700×850 viewport, root-mediated actual screenshots and whole-page DOM. Earlier experiments/Keep decision assigned through a DEV fixture; learner completed Cross3, not the entire lesson. Source frozen through the learner's first debrief check and closed-page probe. See [protocol](PROTOCOL.md) and [exact responses](RESPONSES.md).

- Asked for parentage and letter help, then tentatively predicted RrGg × rrGG with round/green dominance. Chose the new return-to-garden link and all plant/grow/pollinate/collect buttons without being directed to their location.
- Collected10 then90. At100, chose Find next step and the end-of-experiment debrief action. Facilitator said further collection was optional; this is not an unprompted test of stopping behavior.
- Before help in the debrief, identified the two original starters and noticed that a yellow gg self-cross could not produce green under the retained G/g key. Requested dominance help, then entered RRYy × rryy with yellow dominance. Accepted first starter submission; contribution checks not completed.
- Closed-page probe correctly distinguished dropdowns from pea-specific allele boxes, original starters from Cross3 parents, and matching versus different copies. Saw the alternate direct-click hints but used buttons; equivalence was an inference, not tested by this learner.
- Remaining conceptual limits: did not derive75/25 or explain every evidence row. Role instructions cannot erase pretraining. These observations support interface clarity in an assisted synthetic trial, not human learning, independent navigation, classroom timing, or A/B superiority.

## Issue exposed and subsequent fix
After the starter model was accepted, automatic collapse of the model editor left the viewport below the feedback and old-key introduction. Learner explicitly relied on whole-page DOM to understand why G/g returned. Added scroll/focus to the new feedback after each submitted attempt. Root verified at700×850 that the acceptance message and earlier-key explanation now appear together. The learner did not retest this final focus-only change.

Also corrected collection focus to prefer Find next step once available; selector alternatives alone had returned the earlier Collect10 button. Root verified focus on the visible next-step cue after another harvest.

## Root verification
Existing189 tests and production build passed before the trial and after final focus changes. Production excludes the DEV transition fixture. Root used direct pot click and keyboard flower activation as well as main buttons, and observed the normal phase transitions. New screenshot [garden controls](qa-garden-controls.jpg); [debrief inputs](qa-debrief-inputs.jpg); [feedback position after fix](qa-feedback-position-fixed.jpg). Trial screenshots01–12 show the tested pre-focus-fix sequence. Temporary tabs closed and viewport reset; no teacher session/student records used.

## Deployment diagnosis
Failed run47900749689 for e0845b73454260962c85d5ded039c1c754821e83 stopped at startup with no jobs/check runs/build logs. On retry of the unchanged commit, run47916138742 built and deployed successfully. No app/workflow fix was required for that failure; evidence is consistent with the earlier GitHub incident. Collection cap/next-step highlights became live on that retry. This study's UI changes are a separate subsequent publication.

Published UI commit `a5ac50e` through [successful run47918501585](https://github.com/naddicott-dtech/MendelsPeas2026/actions/runs/47918501585). Hosted HTML referenced the new JS/CSS; SHA-256 comparisons matched both local production assets. The final feedback/focus fixes received root browser QA, not a second learner trial.
