# Fresh honors puzzle probe — 2026-12-03

Frozen application commit: a86a74cc07b50329c3358856593228d4e2905c83. One fresh agent, forked without conversation history or code/answer access; inherited model, no model override. This is a synthetic usability/diagnostic probe, not a human-learning study. A model cannot reliably erase its pretrained biology knowledge. Explicitly separate supplied prerequisites, UI teaching, prior model knowledge and inference. Do not fabricate student mistakes or a quantified working-memory model.

Root prepared existing synthetic `debrief-qa&studySeed=317` through normal UI: verified six core/custom experiments, no honors experiment; switched Biology to Honors and opened the unplanted branch. Earlier core answers are fixture data, not this agent's work. Normal teacher storage is untouched. Student uses Chrome at700×850 and UI actions only; no source, storage or hidden-state access. App stays unchanged during the trial.

## Phase 1: observe before reveal

Learner knows two copies per gene, one per gamete, complete dominance/recessiveness and simple allele combinations from the core lesson. Linkage, testcross rationale and RF are new. It predicts, performs the honors testcross, and records an initial interpretation of the two tables before the optional comparison clue. It may then use the clue; log why and what changed. Fill the first-choice fields, but stop before the answer-revealing commit button. Capture exact counts, choice, evidence, tester explanation and uncertainties. Keep an auditable distinction between the learner's first reaction and its help-supported answer.

## Phase 2: concrete tester probe before reveal, then lesson review

Give no correctness feedback before this answer is saved:

“Keep the reveal unopened. For just shape, use R = round and r = wrinkled. The hybrid is Rr and the tester is rr. If an offspring is wrinkled, what must each parent have contributed? If it is round, what must each have contributed? Now replace the tester with RR. Could an offspring's round appearance still tell you which allele the hybrid passed on? Explain with the possible allele pairs, rather than repeating the word ‘mask’.”

Record this answer before clicking the reveal. Then allow normal commit/reveal/review. Record the actual first choice and final response, help opened, and any revisions. Stop before RF sampling; RF calculation usability is outside this request. Close the lesson after recording its result, so the later transfer probe cannot be answered by referring to the visible explanation.

Root scoring (not supplied to the learner): rr child gets r from each; Rr round child gets R from hybrid and r from tester. With RR tester, hybrid R or r both produce round offspring (RR or Rr), so appearance loses the distinction. Require contributions/possible pairs; the phrase “recessive doesn't mask” alone is insufficient.

## Phase 3: changed-pairing transfer after closing the lesson

Present a fictional DIFFERENT configured plant line, not more data from the app. Same kind of hybrid × recessive tester; founders round yellow tall and wrinkled green short. Same400 offspring represented both ways:

| Shape + color | Count | Shape + height | Count |
|---|---:|---|---:|
| Round yellow |172| Round tall |98|
| Round green |28| Round short |102|
| Wrinkled yellow |24| Wrinkled tall |104|
| Wrinkled green |176| Wrinkled short |96|

Ask which pair has stronger evidence of linkage and which looks independently assorted; cite counts and explain why the app's earlier answer need not apply. Ask whether comparing only total round vs wrinkled would distinguish the pairings. No browser, notes, reveal or outside lookup for this probe.

Root scoring (not supplied beforehand): shape+color now favors founder combinations348/400 versus52/400; shape+height is approximately four equal groups. Each table totals400 with200 round/200 wrinkled. Marginal shape totals cannot identify joint association. Accept qualitative explanations; RF calculation is not required. These are authored diagnostic data, not simulated observations from the app or historical Mendel data.

## Interpretation and limits

Look separately for (a) finding/using joint-count evidence, (b) correct linked-pair decision before reveal, (c) mechanistic tester explanation before reveal, (d) transfer to a reversed pairing, and (e) UI friction. Repeating wording from optional help is taught support, not independent discovery. A useful transfer answer is stronger evidence than prose similarity, but still does not establish human learning or classroom timing. Report failures and agent prior-knowledge disclosures, not just successful completion. This protocol adds diagnostic probes outside the actual lesson; it cannot measure unprompted student explanation frequency.

## Executed deviations

The learner spontaneously answered the planned tester contrast with T/t before reveal, including the TT-versus-Tt masking counterfactual. Root accepted that equivalent response and omitted the redundant R/r probe. The changed-line transfer was supplied only after phase2 closed the app. A teacher-requested Cross2/3 next-step-label/bottom-button patch occurred between phases; honors content and behavior were unchanged. See SUMMARY.md for attribution and limits.
