# Replacement Cross 2 scaffold — findings, 2026-12-04

## Shipped change

Replaced the existing keep/revise prompt and placeholder/error guidance in the same response field. It now asks students to choose one experiment, compare expectation with result, or state that they cannot yet predict it. Naming a missing step is invited, not required. No extra writing field or stricter validation. Original guesses and the recorded review remain preserved.

## Observed trial

One fresh, no-history, role-constrained agent received the same synthetic evidence fixture as the preceding trial. Browser tools were unavailable to that agent, so root supplied the visible UI text and performed its requested action in a separate in-app browser tab. Root screenshot: 1280×720. This does not test autonomous navigation or small-window usability.

After the scripted Keep / `idk` / “there are more of them” opening, Continue was disabled and the new feedback appeared. The learner requested exactly one revision:

> I don't know how to predict the Yellow Starter self-cross yet.

Root entered it verbatim. The error disappeared and Continue enabled. The trial stopped before clicking or polishing. No help was opened, and key/sample response stayed unchanged. See phase1.md and first-revision.png.

In the follow-up, the agent reported a vague uncertainty about starting allele pairs at entry, not a specific prediction procedure. Its teacher-help question—“How do I figure out which allele pairs to start with for the Yellow Starter self-cross?”—was formulated during the interview. Do not attribute that more precise question to the original response. See phase2.md.

## Interpretation

The scaffold supported a valid, experiment-specific expression of uncertainty. It did not demonstrate improved prediction, recognition of the faulty key, or understanding of sample size. The accepted response partly follows the supplied wording; we cannot establish an internal learning change. Preserve this honest route rather than demand a fabricated explanation to unlock progression. No extra prompt or semantic grading was added after the trial.

Relative to the preceding trial, this response makes inability to predict explicit instead of attaching a count to a generic uncertainty sentence. Different agents and browser mediation prevent a causal A/B claim. This is synthetic usability evidence, not a real student learning result.

## Independent verification

In a different isolated browser namespace, root entered the exact sentence “I don't know how to predict this yet,” selected Keep, and retained the short sample response. Continue enabled and advanced to Cross 3 with the green-dominant key carried forward and new allele fields blank. Exactly two checkpoint writing fields remain. User’s existing garden tab was untouched.

Regression coverage verifies straight/curly apostrophe uncertainty acceptance and preservation in the committed review/report with a wrong key. All 168 tests in 8 files and production build passed; git diff whitespace check passed. No production deployment performed.


## Same-learner continuation: Cross 3 and debrief

Requested after the initial trial. Same agent and saved trial namespace; prior interview exposure retained. App frozen at 9b1a3b3; no code changes or coaching during play. Root again relayed actual visible UI text and executed the learner’s exact requested actions. The agent had no direct visual inspection, so this continuation assesses content/progression rather than animation or navigation efficacy. User’s normal garden was not touched. Full record: continuation.md; screenshot: continuation-debrief.png.

### What happened in the app

- Kept green dominance and predicted RrGg × rrGg for Cross 3 (50% round, 25% yellow). Collected 10 then 100: final 44 round, 56 wrinkled, 0 yellow, 100 green.
- Proceeded to the debrief still explicitly unsure how the yellow starter could produce green offspring. First submitted original starters RRgg × rrGG under G = green.
- The debrief blocked acceptance and explained that gg self-pollination supplies only g, predicting all yellow despite the observed 25 green offspring.
- Learner requested the walkthrough, then used its supplied RRYy × rryy model and changed to yellow dominance.
- Recorded a relevant explanation linking the yellow starter’s 25 green offspring to a hidden green copy and Cross 3’s all-green result to yy × yy. Explicitly credited the walkthrough. The app accepted it and enabled Choose your investigation; root verified transition into that stage. No custom work or final report was completed in this trial.

### Follow-up versus understanding at completion

Without further page access, the learner correctly traced old gg × gg to all yellow, and revised Yy × Yy to YY, Yy, yY, yy and approximately 3:1 yellow:green. Crucially, it reported that the explicit contributions and combinations were first worked through during the interview, not before submitting the debrief. Its earlier understanding was qualitative and walkthrough-supported. See continuation-followup.md.

On a subsequent new case (YY self-pollination, 1,000 rather than 10 offspring), it correctly said larger samples cannot produce an absent y allele: both contributions must be Y and offspring YY. It again credited the contribution-tracing reasoning prompted by the interview. See continuation-transfer.md. This is evidence of coherent application after a targeted prompt, not independent mastery established by the app alone. Self-reported timing of internal reasoning cannot be independently verified; the observable record is the response sequence.

### Answer to the teacher's question

The learner could finish Cross 3/debrief before explicitly resolving how to generate the starter self-cross prediction. It did not finish with the wrong starter key: the model check successfully required revision and exposed the contradictory evidence. The walkthrough supplied the correct model and a mechanism, and the recorded explanation had relevant content. It is too strong to call this zero understanding; it is also too strong to say app completion resolved the original procedural uncertainty. The extra interviewer question elicited the missing contribution trace.

Source audit agrees with this distinction: starterModelFeedback/debriefModelChecked in src/inquiry.ts check genotype/key fit; finishDebrief accepts a checked model plus noteReady(explanation). src/state.ts noteReady requires nonblank text other than a few bare placeholders, not scientific explanation quality. Thus copying the supplied model and writing accepted text remains mechanically sufficient. This was a code inspection, not a deliberately evasive second learner test.

### Proposed next iteration (not implemented)

Replace the broad debrief writing task with a compact contribution-tracing task tied to the learner’s own starter model. Let the student work one gene at a time: what can pollen supply, what can the egg supply, and can those contributions make the observed green pea? Reuse the existing two-copy graphics/Punnett animation. Compare the old and revised keys and retain a brief keep/change explanation in the existing response slot, rather than adding another essay. An honest uncertainty should open the worked example and a small retry, not just strand the student behind Continue or require padded prose. A small changed case can check whether they apply the rule after the example; avoid a keyword or length-based semantic grader.

Only research artifacts changed in this continuation. No new tests/build needed for documentation and screenshots. These results remain one mediated synthetic AI trial with prior model knowledge and prior interview exposure, not a human-learning validation.
