# Cross 2: a struggling synthetic learner and the idk feedback

2026-12-03. **Partial success:** the feedback made the missing requirement understandable and elicited a result-based reason to keep the current key. It did not establish that the uncertainty clause expressed a worked-through comparison of model and evidence. A separate root control demonstrated that even the unfilled sentence starter enables Continue.

## What happened

A fresh no-history agent used the real checkpoint at700×850 with supplied synthetic earlier work. The initial actions were scripted to reproduce Neal's case: Keep, `idk`, and `there are more of them`. Only subsequent reactions were unprescribed. No biological answer, count-citation requirement or root quality rubric was given to the agent.

After seeing the field feedback and exact remaining requirement, it made one revision and stopped as soon as Continue enabled:

> I noticed Cross 2 had 149 yellow and 151 green, so I am keeping my key because it is close to half of each. I am unsure why the yellow starter had 75 yellow.

The first sentence does real work: it compares observed counts with the recorded50% prediction and uses that agreement to justify Keep. Keeping this incorrect key is permitted at this stage; the trial should not be marked a failure simply because it did not discover yellow dominance. The second sentence references an actual experiment, but its meaning was less clear. The sampling answer stayed “there are more of them,” with no feedback on its scientific quality. No optional help was opened.

## Follow-up: expression versus understanding

After closing the page, the agent admitted it had not worked out what its key predicted for the yellow starter or had a specific expected number in mind. It had followed the sentence-starter form and attached a real result. On the changed-evidence question it could restate the uncertainty, but explicitly identified this as new interview reasoning rather than its original thought. Its eventual teacher question—what to check in the starter experiment to see whether the same key works—names a useful missing step. That question was elicited by the interview, not demonstrated as an unprompted benefit of the app feedback.

| Criterion | Result |
|---|---|
| Understand why Continue is blocked | Yes, identified the placeholder and targeted the review field. |
| Produce a grounded reason for Keep | Yes,149/151 compared with50/50 prediction. |
| Express a specific uncertainty | Partial: a concrete result was named, but no expectation/contrast was articulated at the first stop. |
| Explain that uncertainty afterward | Could identify the missing model-checking step after prompting; did not claim an earlier prediction it had not made. |
| Show that button enablement proves understanding | No; neither the learner trace nor the validator supports that inference. |

## Separate validation counterexample

Root used another isolated namespace, `checkpoint-control-1203`, and entered Keep plus the **literal unfilled** text `I noticed ___, but I am unsure why ___.` and sample answer `there are more of them`. Continue enabled. Root did not click it. This is a deliberate validator control, not a behavior attributed to the learner. It confirms the existing check excludes a small set of placeholders but does not assess meaning. No validation criteria were changed during or after this study.

## Recommended next iteration — proposal, not implemented

Keep the friendly, specific blocked-field guidance. When a learner asks for help or types a placeholder, guide the comparison itself instead of just offering a sentence shape:

> Pick one experiment. What would your current idea lead you to expect? What happened? If you cannot make that prediction yet, name the step you need help with.

This can replace the existing scaffold, not add another required paragraph. A short optional worked comparison or selectable evidence row may help, but should preserve the option to keep a wrong model and express genuine uncertainty. “I can't yet work out what my key predicts for the yellow starter's self-cross” is more useful than merely filling a blank after “unsure why.” Avoid brittle word-count/keyword scoring; rejecting literal template blanks would close the obvious loophole but would not establish understanding. Make clear that Continue records thinking rather than certifying correctness.

## Evidence, provenance and limits

[Protocol](PROTOCOL.md), [phase1 trace](phase1.md), [closed-page interview](phase2.md), [initial feedback](blocked.png), [first revision](first-revision.png), [root filler control](filler-control-viewport.png). Root checked the recorded model, observed counts, exact revised text and enabled button against the screenshot, then independently verified the filler control through the UI. Order of student thoughts/help use relies on the agent's contemporaneous notes; screenshots do not independently prove internal reasoning.

One fresh agent with an inherited model, no override. No-history means no conversation/code context, not erased biological pretraining. Scripted struggle and pressure to follow a learner persona limit ecological validity. The second-phase interview adds support that normal students would not necessarily receive. Do not infer frequencies, classroom timing, learning gains or real-student motivation from this probe.

Application baseline398f3b6; only test initialization infrastructure changed. DEV-only `checkpointStudy=cross2` requires an isolated `checkpoint-*` namespace, supplies fresh seeded engine data, and mounts the actual App and its real controls/gates. Main lesson feedback was frozen. Fixture route and generator were verified absent from production JS. Both trials retain uncommitted drafts at Cross2; no progress was advanced, no normal teacher state accessed, and tabs/viewports were cleaned up.167 existing tests and build pass. No lesson/prompt/grading change made in this study.
