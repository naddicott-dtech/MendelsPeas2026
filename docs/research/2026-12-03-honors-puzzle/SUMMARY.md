# Honors puzzle: fresh synthetic learner — 2026-12-03

One fresh no-history agent identified the linked pairing before the answer, explained the recessive tester with allele combinations before the answer, and applied the idea to a different fictional line whose linked pairing was reversed. This supports the interface's reasoning path for this probe. It is not evidence of learning by a real novice: an LLM cannot reliably discard pretrained genetics knowledge, and the agent explicitly acknowledged that limit.

## Evidence and attribution

| Probe | Observed answer | Interpretation |
|---|---|---|
| First reading, before optional clue | Shape+height:226 round tall +228 wrinkled short, versus22 round short +24 wrinkled tall; color groups123/125/124/128 | Correct descriptive contrast before the answer/clue. Terminology and chromosomal mechanism were not independently established. |
| Optional clue | Opened to understand “linked”; retained pairing | Help supplied the four-equal-groups baseline, linkage/crossing-over language and tester rationale. Label this help-supported understanding. |
| Tester, before reveal | tt supplies t; hybrid T produces tall Tt, hybrid t produces short tt; dominant tester contribution can make TT and Tt both tall | Concrete application beyond merely repeating “doesn't mask.” The agent generated this example after reading the clue, before the reveal. |
| After reveal | Kept choice and retained its existing T/t explanation; noted sampling variation | Confirmation/clarification, not a newly demonstrated discovery. |
| Different-line transfer after closing app | Shape+color now linked:348/400 founder combinations; height groups98/102/104/96 approximately equal | Followed changed evidence rather than memorizing “shape+height.” |
| Marginal versus joint counts | Both summaries200 round/200 wrinkled; those totals alone cannot distinguish linkage | Correctly attended to combinations rather than single-trait proportions. |

Root checked both tables and pre-reveal choice against the saved screenshot, the final response against the post-review capture, and all transfer totals/inferences independently. The chronological account of exactly when optional help was opened relies on the agent's contemporaneous notes/messages; screenshots alone cannot prove that history. This is one synthetic probe, not an A/B result or a learning-effect estimate.

The planned separate R/r tester question was omitted because the agent spontaneously supplied an equivalent, more informative T/t example including the dominant-tester counterfactual before reveal. No answer feedback was sent before the changed-line transfer response. Diagnostic questions outside the lesson elicited these explanations; this does not show how frequently a real student would explain the mechanism unprompted.

## Interface findings

- Shared sample size and repeated parent identities helped. At700px the two compact tables fit side by side; the agent found the intended comparison without toggling tables.
- Opening the optional clue pushes evidence away from the answer box. The agent closed it to restore the overview. Its long written response required internal textarea scrolling.
- Source-family disclosure helps distinguish the new family but adds scrolling before the prediction. The hybrid's early seed card omits “tall,” although setup and results include it.
- “RF” appears on the locked next tab before it is defined. The agent could proceed without knowing it, but expanding the abbreviation would reduce unnecessary jargon.
- It chose500 immediately; this is not evidence that real novices will choose that sample size or experience the same timing.

## Suggested next iteration, not yet implemented

The current page still accepts a non-placeholder final paragraph while its explanation is visible. This agent's success does not establish that the gate detects copying or understanding. If stronger evidence is wanted, replace the generic tester explanation with one short pre-reveal contrast: infer the hybrid's contribution with tt, then consider why TT would obscure it. Keep the number of required responses unchanged. A tiny T/t contribution diagram could support this without a full additional Punnett task.

Smaller presentation refinements: expand RF at first mention; include mature height in both honors parent labels; keep the optional clue compact/collapsible near the evidence. Avoid adding another long worksheet based on one successful synthetic probe. Human observation remains needed for novice confusion, timing and learning.

## Provenance and changes during trial

[Protocol](PROTOCOL.md), [pre-reveal notes](phase1.md), [saved review](phase2.md), [closed-page transfer](phase3.md). App baseline a86a74c. Root prepared only synthetic `debrief-qa` through UI, with six completed core/custom experiments and an untouched honors branch. Learner added honors-observe500, first choice and review, unlocked RF, and stopped without an RF experiment. Earlier core responses were not its work.

During the pause between phases, Neal reported that Cross2's picture-frame handoff did not feel like a Next button. Root changed only core Cross2/3 handoff labels and added a bottom-of-page next-step control. Honors content, data, gates and explanation were unchanged. Record this exception to the otherwise frozen baseline rather than treating the whole run as one untouched build. All trial tabs closed; temporary viewport restored; normal teacher work untouched.
