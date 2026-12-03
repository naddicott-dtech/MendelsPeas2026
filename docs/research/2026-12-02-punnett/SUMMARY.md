# Synthetic walkthrough findings — 2026-12-02

Status: all four runs complete. UI was frozen at `d3ee5f8` throughout the walkthroughs; subsequent teacher-requested help changes are listed below. This is a qualitative comparison, not a human A/B experiment. See [protocol](PROTOCOL.md).

## Completed novice pair

| Observation | Blank-square introduction | Copy-circle introduction |
|---|---|---|
| Assigned single-letter entries | Blocked; copy-count and own-key feedback available | Same |
| Deeper hypothesis recovery | Used pedigree/history and dominance help | Used letter help/history/dominance help |
| Committed prediction | Round/Yellow; RrYy × rryy | Same |
| First 10 → 100 data | 30% round / 40% yellow → 48% / 48% | Identical matched sample |
| Representation | Outside contributions and hypothetical boxes distinguished in final explanations | Same |
| Cross 3 transfer | Entered Rr/rr and yy/yy; stopped before planting | Same |
| Friction | Different guidance surfaces could target different fields; historical evidence required lookup; key starts blank next cross | Separate conceptual/history lookups; retained invalid letters after key change; key starts blank next cross |

Reports: [square](novice-square.md), [copies](novice-copies.md). Initial errors were prescribed. Both agents repaired them and sought useful evidence much more systematically than many human novices might; we cannot infer that the interface caused learning. The identical final explanations do not distinguish the conditions. No layout winner follows.

## Completed rote-procedure pair

Both started with the prescribed Round/Green model: `Rr × rr` and `gg × Gg`, which fits current parent appearances and predicts halves. Both collected the same sample: first ten were 2/4/3/1; all hundred were 31/22/21/26 (round yellow / round green / wrinkled yellow / wrinkled green). Shape moved from 60% to 53% round; color from 50% to 52% yellow. Larger samples need not move every percentage closer on every draw.

- [Square run](rote-square.md): the near-half result initially reassured the model. A later history lookup exposed the yellow starter's self-cross producing green offspring; the agent revised to Yellow before Cross 3. Its interpretation required actively seeking earlier evidence.
- [Copies run](rote-copies.md): used ratio help but did not open history. It qualified the matching ratio as local support, retained Green dominance, and prepared `Gg × Gg` for Cross 3. It recognized that earlier consistency was unresolved. Cross 3 was not run.

This divergence illustrates the pathway through which a misconception can persist; one trace per condition cannot establish that the introductory representation caused it. Neither run tested the proposed mandatory evidence checkpoint. All four completed their assigned interactions without a product blocker. Automation selector failures were excluded from learner-friction findings.

## Recommended iterations

1. **Make revision an explicit scientific decision before Cross 3.** Show the committed Cross 2 key and the starter evidence inline. Ask what the learner is keeping or changing and why. Preserve the first prediction. Carry over the existing key only after an explicit keep/revise choice; the newly selected child still requires its own allele hypothesis.
2. **Set a deadline for reconciling the evidence.** After Cross 3, before custom breeding or linkage, help the learner explain all guided evidence under one model. Use targeted help and a subsequent explanation/application. Custom work is valuable transfer, but an arbitrary custom cross may not distinguish competing models.
3. **Clarify permission versus evidence — implemented after the trials.** Replaced “Your model is ready to test” with “All four allele pairs are entered. Plant to test your prediction.” Field validity is not biological confirmation. The previous phrase was factually accurate; interpreting it as approval is a design risk, not an observed human misunderstanding.
4. **Unify the next action.** Shared field help and footer should clearly identify the same parent/trait or explicitly label why they differ. Keep compact local nudges and the two-copy geometry instead of restoring repeated explanation blocks.
5. **Keep the existing sample comparison and retained animation.** Both runs could consult their first ten alongside all hundred, and distinguish hypothetical allele combinations from collected offspring. This establishes available support, not typical uptake.

Changing the key retaining the old typed letters is not necessarily a bug. Silent translation could alter a hypothesis without consent; an explicit, recoverable correction is preferable. Do not automatically fill a missing allele or replace the student's model with the hidden answer.

## Independent source-review concern

Root found a visual-language ambiguity not reported as confusion by either agent: the two-copy reminder uses two halves for two copies of one gene, while the fertilization scene uses two halves for one contribution each for shape and color. The scene caption states the distinction, but the same geometry does different work. Consider distinct labelled trait tokens for a pollen/egg contribution, preserving a split circle only for the two copies of a single gene. This is a developer design observation requiring visual review, not a synthetic learner finding.

## Limits

Fresh agents used visible UI and screenshots with supplied locators; those locators make navigation easier. Earlier stages were facilitator-prepared fixtures. Same-seed samples control one source of variation but do not turn four runs into an effectiveness study. Prescribed misconception profiles, an external three-chunk task ledger, expert prior knowledge, and unusually attentive help-seeking prevent claims about real memory, comprehension, class timing, or student success rates. See the primary-source context in the protocol. No real student data were used.

## Changes after the frozen trials

Neal requested two symmetric just-in-time lessons during review. These were implemented after all four browser runs finished, and root verified them separately:

- Mixed appearance initials such as `GY` / `RW`: explain that both copies refer to one gene in this model, using the learner's chosen letter family. Do not pick the missing/replacement allele.
- A pair such as `Rr` on a wrinkled parent or `Ww` on a round parent: explain complete dominance under the chosen key, with an option to reconsider the pair or dominance idea. Do not reveal hidden genotype.
- Optional help on other notation systems (BRCA1, wt/+, ABO) and other inheritance patterns (incomplete dominance, codominance, multiple genes). Incomplete penetrance gets a brief, explicitly non-assessed curiosity mention for both paths. These explanations introduce no progress gates or report questions.
- Neutral readiness wording, and CSS scoping so the compact feedback panel does not shrink or break text inside its help dialog.

The original A/B observations do not validate these later additions. Automated checks now pass 125 tests; production build and direct browser checks cover the new feedback. Remaining recommendations above are proposals, not completed UI changes.

## Follow-up: evidence proximity and matching categories

Later teacher review prompted two additional changes: combine the batch picture with its results inside one frame, and compare per-trait predictions with per-trait observations before exposing joint categories. Root reproduced the old narrow-layout distance and verified the new display. A separate [focused synthetic walkthrough](collection-layout.md) used an initial wide view plus an explicitly measured 700 × 850 supplemental check. It interpreted the first ten and all hundred using the same categories as its prediction and successfully reopened the collapsed prediction and joint breakdown. This is a subsequent usability check, not part of the frozen four-run comparison or evidence of a causal learning benefit.
