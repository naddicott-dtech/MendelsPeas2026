# Mendel's Peas 2026 — development handoff

2026-12-02. Neal requested a pause after the seed-collection and repeat-cross work because he is travelling and closing this MacBook. He resumed development on 2026-12-03 and authorized the evidence checkpoints and fresh virtual student trials. No deployment has been performed.

## Current state

Independent local Git repository on main. Latest implementation includes staged prediction gates, autosave/report, typed genotype feedback, optional curiosity help, required first10 then90 sampling, parentage cues, regular open breeding and honors RF. See SPEC.md for adopted decisions and TESTING.md for verification.

Latest completed pass: peas and per-trait counts share one frame; optional joint counts and collapsed prediction review. The investigation now exposes a seed collection drawn from every core/custom harvest, including wrinkled-yellow Cross2 children and individually distinct starter-self offspring. New descendants can be used in further crosses. Selection uses visible appearance and original collection order, with no hidden-genotype preference or purity labels. The original repeat-pattern completion gate was browser-verified, clarified in wording, and given an optional75/25 shape hint. A repeat remains a valid experiment but does not fulfill the report challenge.

Latest saved-seed provenance build passes; 156 tests pass. GitHub synchronization and fresh walkthrough results are recorded below. Browser tests used separate trial namespaces; Neal's normal localhost session was not reset. Lesson work is saved in that browser's localStorage, not in Git or on a server. Keep the same browser profile and origin when resuming his playthrough.

## Resume preview

From this folder, run `npm run dev` and open `http://127.0.0.1:5173/`. Use the same port for the existing autosave. Choose Resume, not Start fresh, to keep Neal's progress. The dev server was stopped for the Dec 2 pause and restarted for the Dec 3 implementation review. Dependencies are already installed.

Useful test fixture: `http://127.0.0.1:5173/?trial=breeding-collection&studySeed=317` has completed core work, a deliberately repeated custom cross, a successful wrinkled-yellow self-cross, and an unplanted next generation. It is synthetic QA data, not Neal's normal session. Other trials are documented under docs/research/2026-12-02-punnett/.

## Remaining design proposals

- Harmonize shared field feedback and footer next-action targeting.
- Connected garden art/direct interaction is implemented below. A fresh learner test of discovering the scene targets is still useful.

## Study caveats and teacher boundaries

Four frozen-version synthetic A/B walkthroughs and a later focused collection-layout check are complete. They found actionable lookup/continuity demands but establish neither a winning layout nor learning or human memory effects. See research/SUMMARY via the link in TESTING.md.

Neal values wrong initial guesses when students recognize and explain the mismatch; revisions must preserve their history. Penetrance is optional curiosity and is not a recall/assessment expectation even for Honors. The Dec 2 pause is superseded by the Dec 3 request to resume. Hosting still requires a separate deployment task.

## GitHub synchronization, 2026-12-03

Neal supplied and authorized synchronization with https://github.com/naddicott-dtech/MendelsPeas2026. The remote MIT license commit was merged into the complete local history. At that synchronization checkpoint development remained paused; Neal subsequently resumed it for the work below. Hosting has not been deployed.

## Evidence checkpoints, 2026-12-03

Implemented an immutable keep/revise decision after Cross 2, with the old key and actual earlier counts beside it. Cross 3 carries only the chosen key, leaving the new parents’ pairs blank. An integrated debrief after Cross 3 records starter-model attempts, provides targeted evidence feedback and a revealable walkthrough, then records one explanation before either route unlocks. This replaces the old Cross 2/Cross 3 generic reflections and the final-page conclusion/revision fields. Legacy answered notes remain in reports; existing advanced sessions get the new debrief without resetting experiments. See SPEC.md and TESTING.md for details.

Two fresh serial walkthroughs are complete: one revised at the inline evidence checkpoint, another followed a prescribed Keep path and recovered through explicit debrief help. Both reached investigation without blockers; narrow views remained readable but long. The optional walkthrough now collapses after a successful check, and guidance points to the remaining explanation action. Root verified this follow-up plus preservation of an older synthetic session’s custom crosses. Final checks: 133 tests and production build pass. Detailed caveats and notes are in docs/research/2026-12-03-evidence/SUMMARY.md. The preview is running at the usual local origin for teacher review.

## Scrolling refinement, 2026-12-03

Neal requested collapsing completed experiments and keeping evidence near explanations. Cross 2/3 now offer Use these results after the final pictured harvest, fold the garden at the checkpoint, and retain a reopenable complete experiment. Compact actual-data tables sit beside/above keep/revise and the sampling response. Checked starter fields collapse; the final explanation has both starter tests and a selectable Cross 1/2/3 evidence row. New checkpoint view preferences persist without rewriting experiments or guesses. Root verified handoff, reopen, reload, data fidelity, model edits, 700/390-pixel layouts and continuation using a fresh isolated synthetic run. See TESTING.md and the two new compact-layout screenshots. A subsequent fresh small-window walkthrough is recorded below.


## Fresh small-window trial and fertilization correction, 2026-12-03

Fresh synthetic walkthrough at 700×850 completed the guided core/debrief on frozen commit 9695a77. Handoffs were obvious; final evidence and question fit while writing. Full child ancestry required reopening Cross 2, and the final cross selector required an upward scroll. See docs/research/2026-12-03-small-window/SUMMARY.md; this is navigation evidence, not human learning or timing. Suggested compact provenance/selector refinements remain proposals.

Neal then identified the apparent four-allele transfer in self-pollination. Fertilization now follows only color: two-copy parent circle shuffles, two single-copy contributions travel, then a neutral seed develops in a pod around the two copies. Self-pollination uses one source circle. No hidden letters or engine changes. Replay now remounts the animation even when already on the fertilized phase and scrolls it into view. Core self/cross browser checks and reduced-motion 700px view pass; automated core/honors checks cover both parent modes. 143 tests and production build pass. Preview remains running.


## Honors puzzle spoiler correction, 2026-12-03

Removed the linked shape–height answer and the independent shape–color clue from About. New neutral text invites investigating inheritance together. SPEC.md’s Honors route records Neal’s requirement that students identify linked versus unlinked pairings from testcross evidence, along with his original Punnett demo reference. At this stage the full honors spoiler audit, decision checkpoint and reveal timing remained pending (completed in the later entry below); this change does not claim to implement them. Neal has not yet personally tested honors. Continue art-pass planning separately.


## Connected garden art and direct interaction, 2026-12-03

Neal approved the art/interactivity proposal and requested a Luna visual comparison. Luna was unavailable; he explicitly approved gpt-6.1-terra instead. New botanical SVGs connect actual sampled peas in hanging pods to the tray, including an enlarged opened pod and larger-harvest flower-to-pod growth. Only the egg parent grows the cross offspring pods. Direct seed/pot/plant/flower targets share prediction gates with retained buttons and support Enter/Space. No genetics changes or new required lesson questions.

Terra compared initial and revised artifacts with the photographic reference: all YES, medium confidence. Its initial large/regular-pod observation prompted smaller pods and varied angles/spacing; root reviewed the references and results. Final mixed and short-honors variants had no further substantive mismatch flagged. This is a visual heuristic, not anatomical certification or learner evidence. See docs/qa/art-pass/REVIEW.md and TESTING.md. The honors spoiler/decision review was still pending at this stage; see its later completion below. The local preview remains running.


## Saved-seed identity and origin groups, 2026-12-03

Neal questioned already-saved peas and requested compact origin groups plus rapid virtual-student comparison. Verified Saved is individual-ID based, never genotype based; Cross 1 auto-saves two actual children, and trays include earlier batches. Added explicit badges, cumulative tray wording and stable seed numbers. Single catalog now filters by original/self/Cross1/Cross2/Cross3/custom source, with both selected parents held in a sticky summary. Read-only regular-garden source catalog is available within the tray. Same-looking individuals remain separate choices.

Two fresh serial synthetic agents completed the same tasks on frozen accordion/filter variants (92b233e). Both succeeded; accordion required more return travel to the summary. Root selected filter and added sticky summary, then checked the full lesson, save/reload and narrow layouts. 156 tests and production build pass. See docs/research/2026-12-03-seed-picker/SUMMARY.md for caveats, fixture changes and screenshots. Honors puzzle/spoiler audit was pending at this stage; see its later completion below. Preview still running.


## Honors pairing puzzle completed, 2026-12-03

Students now collect the testcross, compare the same offspring in two compact joint tables, commit an explicit linked-pair choice and evidence, then see the answer. The following keep/revise response combines evidence interpretation with the tester’s role and unlocks RF. First choices and the exact count snapshot survive more sampling, later edits and reloads. Old RF work stays saved but cannot skip the new checkpoint. Report completion also requires it.

Spoilers removed from the source-family emphasis and honors footer; the existing neutral About text stays. Generated report/export paths no longer give the linked-pair answer or initial RF away before their respective gates. The initial explanation repeats actual counts, and the completed observation garden collapses beside the comparison. Two new responses replace the two older honors responses. No engine changes, hosted deployment, or fresh virtual-student study in this pass.

Validation and browser trial results: TESTING.md, honors puzzle section. Local preview remains running for Neal’s review. The next useful instructional check is a novice honors playthrough of the optional clue and keep/revise explanation; human timing and actual learning remain unvalidated.

## Separate self-pollination draws, 2026-12-03

Selfing now visibly rerolls twice in sequence: pollen draw → pollen waits at flower → fresh egg shuffle/draw → seed develops. Parent retains both hidden copies; caption states the same version can be passed on twice. The engine already samples gametes separately and was unchanged. Cross-pollination stays as before. Browser timing and reduced-motion checks pass;163 tests/build pass. See TESTING.md and docs/qa/serial-selfing for observed frames. Preview remains running.

## Fresh honors trial and clearer core navigation, 2026-12-03

Fresh synthetic honors learner: correct pair before clue/reveal; help-supported concrete tester reasoning before reveal; correctly switched to shape+color on closed-page fictional transfer data and rejected marginal counts as sufficient. See docs/research/2026-12-03-honors-puzzle/SUMMARY.md for exact evidence, UI observations, limits and proposed refinements. No honors content changes in this pass.

Teacher concurrently found Cross2's in-picture handoff did not feel like Next. Added explicit Next beneath the seed tray for Cross2/3, with disabled sample-count guidance; updated the picture button wording to match. Verified0→10→100 gating and transition to the existing reflection in notation-qa.163 tests/build pass; preview remains running. Human novice timing/learning remains unvalidated.

## Explain Cross 2's disabled Continue, 2026-12-03

Teacher's mock `idk` response exposed silent placeholder rejection. Added inline, accessible feedback and a precise linked list of unfinished requirements beside Continue; no new prose grading rules. Specific uncertainty enables progression even with the same wrong model. Dynamic sample-size prompt/report now say300 when appropriate. Browser reproducer and167 tests/build pass; see TESTING.md. Preview remains running.

## Struggling learner checkpoint probe, 2026-12-03

Fresh role-constrained learner moved from `idk` to a count-based Keep rationale plus an ambiguous starter uncertainty. Follow-up showed the latter initially followed the scaffold without deriving a prediction; a useful teacher question emerged only in interview. Separate root control: literal unfilled sentence-starter blanks still enable Continue. This is a partial success for expression/navigation, not evidence the gate ensures understanding. See docs/research/2026-12-03-cross2-struggle/SUMMARY.md for proposed comparison-focused scaffolding and caveats. No instructional/validation change made; only a DEV-only isolated fixture initializer was added.167 tests/build pass, production fixture exclusion checked, preview remains running.
