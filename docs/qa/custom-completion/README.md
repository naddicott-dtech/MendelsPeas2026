# Custom investigation completion — 2026-12-07

Teacher authorized replacing the new-pattern hard gate after real student testing, accepting wrinkled-yellow exploration, and adding concrete75/25 and100%-yellow hints. See the dated correction in SPEC.md.

The report can now follow a documented repeated cross after the visible lower-credit warning. A wrinkled-yellow parent qualifies as the alternative exploration even with Cross2's expected distribution; it is not falsely called new. A new expected joint distribution still has priority. At least100 offspring and the existing explanation remain required. All attempts stay in the report. No numeric score is assigned.

Goal/targets are at entry; a prominent cue beside the plant's collection controls states whether the sampled mix is new, accepted wrinkled-yellow exploration, or repeats a named guided cross. Review result and finish jumps to the explanation and completion area. Targets are examples, not a whitelist:75% round/25% wrinkled;75/25 for both shape and color;100% yellow.

Browser QA at700×850 used separate synthetic DEV fixtures on an isolated local origin. Recreated Cross1, followed the new cue, wrote an explanation, saw the warning and enabled Build report with this repeated pattern, reached Report, and verified both repeat-status and warning-acknowledgment text in the rendered report textarea. Then tested a second cross rrYy × Rryy (wrinkled yellow × round green), whose expected joint distribution matches Cross2. The alternative was accepted and reported accurately, with both attempts' explanations preserved. Screenshots: repeat-continuation.jpg and wrinkled-yellow-continuation.jpg.

QA found a stale first-attempt warning while the second attempt still lacked an explanation. Active-cross feedback now waits for that explanation; after entry it shows the accepted alternative and normal Build my report. A hot-reload Resume dialog temporarily intercepted automated typing; resuming restored normal input. This was development reload behavior, not a student progression bug.

199 tests passed, including continuation/report preservation, wrinkled-yellow repeated distribution, first-try eligibility, sample/note minimums, exclusion of optional free work, genuine novelty priority, active-attempt feedback, and distinguishing the repeated75/25-color self-cross from an all-yellow target. Production build passed. No new learner-agent trial was requested; this is implementation/browser QA, not evidence of human learning. Tabs closed and viewport reset; isolated dev server stopped.
