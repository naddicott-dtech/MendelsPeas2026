# Lab bench implementation — 2026-12-07

User approved applying the Lab bench mockup to the actual app while preserving plant art and lesson logic, with small-window QA and a fresh struggling virtual learner before publication.

## Scope
- Self-hosted Atkinson Hyperlegible regular/bold (Braille Institute; SIL OFL included under public/fonts). No runtime external font request or new package dependency.
- Navy masthead, blue actions, flatter neutral surfaces, compact headings and stage navigation. Sidebar on wide screens; wrapping stages on narrow screens.
- Layout wrappers only in App/Garden. Existing garden SVG, direct-click targets, experiment actions, state, genetics, gates, saved guesses and report logic unchanged.
- At roomy desktop widths, harvested garden and trait results share columns. Narrow layouts retain readable plant art and put results below the tray. Counts link wording works in either layout.
- Debrief keeps evidence alongside the task at700px, with shape/color inputs paired under each clearly named original starter.

## Verification before learner trial
- 189 tests across11 files passed; production TypeScript/Vite build passed.
- 700×850: introduction, Cross3 entry, debrief inputs, honors founder/F1 steps rendered without page-width overflow.
- 1280×720: harvested plants/results side by side; collection cap disabled at300 and highlighted next-step cue visible.
- Direct seed click planted; keyboard Enter on planted-pot target grew the plant. Existing SVG art retained.
- Built CSS references local font paths relative to the deployed assets directory.

## Trial
Fresh no-history agent; assigned prior experiments and keep decision through DEV-only transition fixture, then actual Cross3 and debrief. Not a complete lesson trial or human-learning measurement. See learner record for exact interactions and limitations. Source frozen during trial.

## References
Approved Lab bench mockup drew on simulation/control proximity in Gizmos, lesson navigation in Khan Academy/TED-Ed, and approachable educational presentation. Existing pea art was reused; no third-party illustrations copied.

## Trial result and final polish
The learner reached Your investigation without a navigation block, saved a Cross3 seed, and distinguished key meanings from original-starter allele pairs. Their correct model followed the explicit walkthrough; it was not an independent discovery. Earlier evidence scrolled above the viewport while editing lower fields, but focused feedback repeated the decisive self-cross result. No lesson or gate changes were warranted. See [full learner record](learner-trial.md).

After the frozen trial, three cosmetic overrides standardized the explanatory-panel heading font, panel corner radius, and honors family-step accent. Root visually checked these; the learner did not rerun them.
