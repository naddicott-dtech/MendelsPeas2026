# Evidence checkpoint findings

2026-12-03. Two fresh synthetic learner profiles tested the new flow from the introduction through the guided investigation. This is a usability audit with prescribed misconceptions, not an effectiveness study. See [protocol](PROTOCOL.md).

## Observed routes

| Profile | Before Cross 3 | After Cross 3 |
|---|---|---|
| [Green-model learner](green-model.md) | Revised Green to Yellow despite Cross 2 matching. The repeated yellow-self result (28 green/100) contradicted its gg yellow parent. | Correctly distinguished original starters from children and submitted a coherent starter model. No optional help used. |
| [Hurried novice](novice.md) | Scripted Keep decision, based on matching Cross 2; the key carried forward while new child allele fields stayed empty. | Initially submitted RRgg / rrGG under Green. Targeted feedback referenced the actual yellow-self result (25 green/100); the learner then used the optional evidence walkthrough to revise. |

The first route demonstrates that earlier evidence is available beside the decision without a history lookup. The second exercises the recovery path when that opportunity is missed. Neither trace measures how often real learners notice the evidence or understand the explanation. The novice's persistence and initial debrief error were prescribed; they are not spontaneous findings.

## What the checks establish

- A syntactically and appearance-consistent wrong key can still be tested in Cross 3.
- Missing required choices/explanations block progression. A changed key does not silently translate or fill a new child's allele pairs.
- Original-starter labels distinguish the debrief's targets from the children used in the two tester crosses.
- Help is available after a committed debrief attempt. Wrong submissions remain in the record and do not require restarting.
- Root's separate full browser check reached the report and verified preserved initial guesses, Keep decision, wrong submitted starter model, corrected model, feedback and explanation after reload. This is workflow verification, not a learner result.

## Limitations and next questions

The first profile still found long result pages and some repetition of keep/change reasoning. Its final explanation did add both original starters, both traits and later-cross evidence. It found Record → completed summary → Choose clear. DOM locators reduce the navigation demands of these trials, so screenshots and a real small-screen pilot remain necessary.

A completed debrief only establishes a checked model and a substantive text attempt. The app does not semantically assess the explanation. Copying an explanation or entering weak prose remains possible; the report is evidence to review, not certification of understanding. Real learners are needed to establish pacing and conceptual transfer.

## Follow-up changes and verification

After both trials, root made two small presentation changes: the optional evidence walkthrough collapses when the revised model passes its check (it remains reopenable), and the Cross 3 continuation hint then specifically asks for the explanation/record action. These changes respond to the observed vertical separation; the two synthetic trials did not test the follow-up version.

Root verified the revised behavior separately at 700 × 850 using the older `breeding-collection` synthetic session. Its existing five core datasets and custom experiments remained intact. The new debrief appeared before the branch, a YY starter attempt received feedback, an open walkthrough collapsed after correction to Yy, and the explanation fit visibly below the compact reminder. Completing the debrief restored the existing Custom cross 3 and enabled the already-earned report action. Viewport reset. A legacy session with insufficient core samples now receives explicit collection guidance rather than an apparently inert Check button. Seven new state tests plus the existing suite pass: 133 total; production build passes.

[Final narrow debrief screenshot](../../qa/evidence-debrief.png).
