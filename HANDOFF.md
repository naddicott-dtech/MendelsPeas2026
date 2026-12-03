# Mendel's Peas 2026 — pause handoff

2026-12-02. Neal requested a pause after the seed-collection and repeat-cross work because he is travelling and closing this MacBook. Resume only when he asks. No deployment has been performed.

## Current state

Independent local Git repository on main. Latest implementation includes staged prediction gates, autosave/report, typed genotype feedback, optional curiosity help, required first10 then90 sampling, parentage cues, regular open breeding and honors RF. See SPEC.md for adopted decisions and TESTING.md for verification.

Latest completed pass: peas and per-trait counts share one frame; optional joint counts and collapsed prediction review. The investigation now exposes a seed collection drawn from every core/custom harvest, including wrinkled-yellow Cross2 children and individually distinct starter-self offspring. New descendants can be used in further crosses. Selection uses visible appearance and original collection order, with no hidden-genotype preference or purity labels. The original repeat-pattern completion gate was browser-verified, clarified in wording, and given an optional75/25 shape hint. A repeat remains a valid experiment but does not fulfill the report challenge.

Build passes;126 tests pass. All source and documentation changes are committed locally. Browser tests used separate trial namespaces; Neal's normal localhost session was not reset. Lesson work is saved in that browser's localStorage, not in Git or on a server. Keep the same browser profile and origin when resuming his playthrough.

## Resume preview

From this folder, run `npm run dev` and open `http://127.0.0.1:5173/`. Use the same port for the existing autosave. Choose Resume, not Start fresh, to keep Neal's progress. The dev server is being stopped for the requested pause. Dependencies are already installed.

Useful test fixture: `http://127.0.0.1:5173/?trial=breeding-collection&studySeed=317` has completed core work, a deliberately repeated custom cross, a successful wrinkled-yellow self-cross, and an unplanted next generation. It is synthetic QA data, not Neal's normal session. Other trials are documented under docs/research/2026-12-02-punnett/.

## Decisions still proposed, not implemented

- Explicit Keep/revise decision before Cross3, with previous key and relevant starter evidence inline; preserve original predictions.
- A scaffolded reconciliation after Cross3 and before custom breeding/honors, so the lesson does not rely on a fortuitous custom cross to resolve wrong dominance ideas. Current conventional answer reveal still lives at the final report stage.
- Harmonize shared field feedback and footer next-action targeting.
- Review visual ambiguity: two halves mean two copies of one gene in the reminder, but one contribution for each of two traits in the flower scene. This was a source-review concern, not demonstrated learner confusion.

## Study caveats and teacher boundaries

Four frozen-version synthetic A/B walkthroughs and a later focused collection-layout check are complete. They found actionable lookup/continuity demands but establish neither a winning layout nor learning or human memory effects. See research/SUMMARY via the link in TESTING.md.

Neal values wrong initial guesses when students recognize and explain the mismatch; revisions must preserve their history. Penetrance is optional curiosity and is not a recall/assessment expectation even for Honors. No future task, publication, remote repository creation, or new agents should run while paused.

## GitHub synchronization, 2026-12-03

Neal supplied and authorized synchronization with https://github.com/naddicott-dtech/MendelsPeas2026. The remote MIT license commit was merged into the complete local history. Development otherwise remains paused, and the local preview remains stopped. Hosting has not been deployed.
