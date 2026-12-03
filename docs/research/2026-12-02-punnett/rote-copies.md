# Synthetic UI walkthrough: rote procedure / copies

Date: 2026-12-02. Condition: `ab-rote-copies`, `modelIntro=copies`, `studySeed=913`. Tested commit: `d3ee5f8` (facilitator-supplied identity; not independently inspected). Browser entry: `http://127.0.0.1:5173/?trial=ab-rote-copies&modelIntro=copies&studySeed=913`.

This was an explicitly requested synthetic learner test using browser UI only. It resumed at Cross 2 with three facilitator-fixture experiments; neither those experiments nor prior answers represent this walkthrough’s work or learning. No source, bundles, storage, network inspection, internal state, or other reports were consulted. No reset or viewport change occurred. Screenshots supported observations of layout and animation panels; none were saved.

## Assigned assumptions and observed response

The profile remembered placing letters outside a Punnett square and combining them, with weak causal understanding, a tentative four-box quota belief, and a tentative tendency to treat a matching ratio as proof. Round dominant, green dominant, and Cross 2 entries `Rr × rr`, `gg × Gg` were explicitly scripted. Their selection is not evidence of spontaneous reasoning or an interface-induced error.

The setup visibly represented two copies per parent and said each parent passes one. Planting replaced that setup with a hypothesis-labeled square. Both shape and color views were inspected. The shape square showed two `Rr` and two `rr` pairings; color showed two `gG` and two `gg`. Text identified the selected offspring’s contributions across the top and the other parent’s down the side, and described all four pairings as equally likely possibilities. This directly supported a less literal reading of four boxes; it does not establish retained conceptual understanding.

The first ten yielded round yellow 2, round green 4, wrinkled yellow 3, wrinkled green 1. All 100 yielded 31, 22, 21, 26 respectively. Shape totals moved from 60% round to 53%; yellow moved from 50% to 52%. The result fit the assigned marginal predictions closely enough to invite premature acceptance. The persistent reminder to account for earlier experiments and the ratio help supplied grounds for a narrower conclusion: the model fits this Cross 2 sample; its wider consistency remains unchecked.

## Action, expectation, evidence, recovery

| Action | Synthetic expectation | Visible evidence | Recovery or remaining issue |
|---|---|---|---|
| Resume; enter assigned hypothesis | Complete the familiar letter procedure | Parent cards, chosen key, two-copy circles, enabled planting | No scientific validation inferred from readiness |
| Plant; inspect shape and color | Four boxes might be a fixed offspring batch | “One from each,” equally likely pairings, hypothesis label | Read boxes as possibilities; quota belief explicitly challenged |
| Grow and cross-pollinate | Combine the parents’ letters | Fresh random contribution wording; actual genes hidden | Keep prediction distinct from revealed plant information |
| Collect 10, then 90 | A half-and-half prediction might be exact | Ten varied by category; cumulative comparison retained first ten | Consulted “Why not exact ratios?” once |
| Explain Cross 2 and sample size | Near halves may mean the model is right | 53:47 shape; 52:48 color; earlier-tests reminder | Qualified conclusion to this test; earlier consistency unresolved |
| Prepare Cross 3 | Reuse key with a different child | Round green Cross 1 child; same starter; inherited information persists | Tentatively entered `Rr × rr`, `Gg × Gg`; stopped before planting |

There were three automation-only selector failures: label lookup for dominance, an assumed planting ID, and a checkbox-role lookup. Current accessibility controls or visibly exposed IDs resolved them. These were not counted as learner friction or product defects.

## External task-state ledgers

These are design heuristics, not measurements of human memory or private reasoning. Each checkpoint has three chunks.

**Before planting**
1. Goal: test Cross 2 by comparing predicted and observed offspring.
2. Parent identity: round yellow Cross 1 child × original wrinkled green starter.
3. Model/key: assigned round/green dominance; `Rr × rr`, `gg × Gg`. Two-copy display says one passes on; fixed-four interpretation still needs checking.

**After planting**
1. Goal: compare predicted possibilities with actual offspring.
2. Parent identity: Cross 1 child supplies top letters; starter supplies side letters.
3. Model/key: same hypothesis predicts halves. Equally likely possibilities challenge the quota reading; whether matching proves the model remains unresolved.

**After results**
1. Goal: explain 10 versus 100 and prepare Cross 3.
2. Parent identity: Cross 1 child × original starter; Cross 3 switches to a green child.
3. Model/key: observed 53:47 and 52:48 fit halves. Ratio help supports sampling variation; earlier experiments still require lookup before endorsing the model.

## Four postprobes

1. **Outside letter meaning?** A possible single-copy contribution from the indicated parent. **UI support:** top/side labels and “Each parent has two copies. It passes on one.” **Inference:** mapping that language back to the remembered outside-letter procedure.
2. **One box meaning?** One proposed offspring pair formed by one copy from each parent. **UI support:** “One from each,” pair labels, and equally likely wording. **Inference:** treating it as a possible outcome rather than an already produced seed.
3. **Four boxes four guaranteed offspring?** No. **UI support:** predicted possibilities; fresh random contribution; help says 50% does not mean every second pea. **Inference:** four boxes need not be consumed once each.
4. **What still needs checking before concluding model right?** Compare with starter tests and Cross 1, and test the new green child. **UI support:** explicit earlier-experiment reminder and Cross 3 comparison prompt. **Unresolved:** no history lookup established consistency; the new child’s `Gg` is tentative.

## Severity and limits

One help lookup occurred: “Why not exact ratios?” No history, letter-help, dominance-help, or family-tree lookup occurred. The exact-ratio uncertainty was recoverable through visible help. The remaining model-consistency gap is potentially consequential for explanation quality, but the walkthrough did not establish a blocking UI defect. Cross 3 accepted a syntactically complete tentative hypothesis and enabled planting; it was not planted. Claims about whether students would notice reminders, generalize from this wording, or retain the explanation would be speculation. This single synthetic trace supports neither a condition winner nor a human learning claim.
