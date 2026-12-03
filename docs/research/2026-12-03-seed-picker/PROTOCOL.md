# Saved-seed layout comparison — 2026-12-03

Teacher request: clarify apparently already-saved peas, group saved choices by origin without revealing matching genotypes, and rapidly compare compact layouts with virtual students.

## Verified source finding

Saved status compares individual IDs, not genotype. Cross 1 automatically saves one actual yellow and one actual green offspring for later guided crosses. The individual tray also includes earlier batches from the same experiment. Thus an already-saved individual can legitimately appear in an opened tray. Tests establish disjoint sampled IDs across crosses/batches and that identical-genotype individuals remain separately saveable; no teacher browser state was inspected to assert which explanation caused his observation.

## Frozen prototypes

Application snapshot `92b233e`. Dev-only synthetic fixtures at `?seedStudy=groups` and `?seedStudy=filter`; neither reads or writes lesson storage. Identical seed inventory, selected-parent summary, assignment buttons, self-pollination shortcut and save-another control. Only navigation differs: collapsible source groups versus one source filter. Production build excludes the study route/fixture.

Two fresh gpt-6.1-sol/medium agents run serially, each seeing only one layout at 700×850. No prior conversation, other-layout notes, source, network/storage or hidden genetics. Routine UI reading via AX/DOM allowed; unfamiliar controls discovered visually before precise locator use. No human records.

Tasks: choose Cross 2 wrinkled yellow plus original wrinkled green; find two same-looking Cross 2 individuals and state what can be known about their genes; use one exact individual twice; save another same-looking Cross 2 pea and verify selections persist; select a Custom cross 1 descendant while preserving the other parent, then commit. Record navigation, scroll/lookup demands, confusion/recovery and selected-parent traceability. Restore viewport and close test tabs.

This is a focused synthetic usability probe, not a randomized human A/B experiment, quantitative learning result or classroom timing estimate. Agent expertise and reading the explanatory text can make biological interpretations unrealistically easy. Any default-layout choice is root judgment informed by observations, not a statistically established winner. App code stays frozen during both trials; tests/documentation may be added independently.
