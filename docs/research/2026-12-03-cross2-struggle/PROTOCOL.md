# Struggling-learner Cross 2 checkpoint probe — 2026-12-03

Question: does the new feedback help a learner turn `idk` into an evidence-linked uncertainty, rather than just find text that enables Continue?

Baseline lesson:398f3b6. One fresh agent, no conversation history, inherited model without override. Uses only the brief and visible UI; cannot inspect source, hidden storage, root protocol or past studies. The learner's scripted starting actions reproduce the teacher's situation: Keep selected, review=`idk`, sampling=`there are more of them`. After that setup, no prescribed biological conclusion or required count citation is supplied. Stop at the FIRST enabled Continue, before clicking; no retrospective polishing. A request to act struggling cannot remove a model's prior knowledge, so report a synthetic usability/diagnostic probe, not human learning.

## Fixture and boundaries

An isolated DEV-only route mounts the actual App, ModelReview, SamplingReflection, remaining-actions guidance and Continue gates. Only initial state differs. Route: `?checkpointStudy=cross2&trial=checkpoint-struggle-1203&studySeed=317`. It requires a `checkpoint-*` trial namespace and uses its isolated autosave. New sessions generate earlier self tests and Cross1 through the normal seeded engine, then Cross2 first10 +90 +100 +100. R/r round dominance and G/g green dominance, parent guesses Rrgg and rrGg, predict50% round/50% yellow. No review is committed and both explanation fields are empty initially. No browser record was copied or injected. These are synthetic samples comparable to, but not exact copies of, the teacher's pasted counts. Real genotypes remain hidden as in the app.

The fixture module and route must be absent from production build. Normal App's default initializer and saved-session behavior stay the same. Do not change the feedback or gates during the trial. Earlier work is supplied context, not this agent's performance. Viewport700×850. Other student/teacher storage is not read.

## Phase 1: natural reaction to the block

Record initial disabled state, exact UI feedback, first attempted revision, further attempts only if the button stays disabled, help use and source of any learning. Stop as soon as Continue enables. Record exact wording before any interview questions. The agent is asked about remaining uncertainty and whether biology or expression changed, but is not given root's evidence-quality rubric or asked to cite an experiment in advance. Do not coach toward the correct dominance key.

## Phase 2: closed-page explanation

After phase1 is frozen, close the page. Ask the learner to explain what concrete result it meant in its own recorded sentence, what it understands versus remains unsure about, and what it would ask the teacher. Approximate numbers or honest non-recall are acceptable. Then change the result it referred to and ask whether its same sentence would still fit. Choose the counterfactual only after seeing phase1, without giving biological correctness feedback first. This distinguishes an evidence-dependent uncertainty from a sentence that could be pasted into any investigation. The interview itself may prompt deeper thinking: score phase1 and phase2 separately.

## Root criteria (not supplied to learner)

- Navigation: identifies the rejected placeholder/choice and uses guidance to find the field.
- Expression: replaces `idk` with an identifiable uncertainty, without requiring correct genetics.
- Grounding: refers to a real experiment/result or a clear conflict between expectation and observation; spelling, verbosity and exact recall aren't criteria.
- Meaning: can explain the same uncertainty independently of the sentence starter and respond appropriately when that evidence changes.
- Gate-only success: generic wording, literal blanks or unexplained vocabulary unlocks Continue but does not demonstrate the above. Do not equate access with understanding.

Root may separately test a deliberate filler response in a different synthetic namespace. Label this a validation counterexample, never attribute it to the learner. It can establish gate limitations even if this learner produces a substantive answer. Do not impose a new word-count/keyword rule or change the lesson based only on one model trial.
