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
