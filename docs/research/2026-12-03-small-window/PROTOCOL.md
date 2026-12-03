# Fresh small-window learner walkthrough

2026-12-03. Requested by Neal after completed-experiment folding and nearby evidence were implemented. Frozen application commit: `9695a777669e4ed2ed222b4490e7fa140f544bde`.

## Question

Can a fresh synthetic novice find the next action and relevant evidence in a small window without confusing the current question or which peas are parents?

## Setup

- One fresh gpt-6.1-sol/high agent with no inherited conversation or earlier walkthrough reports.
- New UI-only trial `small-window-fresh-1203`, seed829. Starts at the introduction, completes the five guided experiments and debrief, stops at the first custom-investigation screen.
- 700 × 850 viewport set before playing and checked against rendered dimensions; reset afterward.
- Profile: remembers Pigeonetics' one contribution per parent, shaky on paired alleles/dominance, no assumed Punnett-square understanding. Initial green-dominance belief comes from familiarity. Later errors/revisions are not prescribed.
- No source, hidden genotype, browser storage, network, answer-key or other-tab access. Only generated synthetic answers and screenshots are saved.

## Discovery controls

Initial-stage locators reduce routine automation effort. New handoff, folding and checkpoint locators are deliberately withheld. At the final Cross 2 harvest, checkpoint, sampling question, debrief and final writing area, the agent must inspect screenshots before acting and scroll to discover controls visually. DOM/AX supports reading and precise input after discovery, not jumping to off-screen controls it would not otherwise notice.

One explicit probe asks the learner to reopen completed experiment detail and return to the question; this action must not be reported as spontaneous. A short task ledger tracks current question, parent source and required evidence. This is an audit aid, not a calibrated simulation of working-memory capacity.

## Evidence and limits

Record observed actions, visible wording, scroll/lookup demands, loss and recovery of context, parent-source interpretations, and completion/blockers. Separate prescribed beliefs, observed UI behavior, model expertise and speculative human effects. No layout A/B comparison, human learning claim, class-duration estimate or success-rate inference follows from one synthetic run. Root keeps application code unchanged during the study and reviews the resulting notes before recommending changes.
