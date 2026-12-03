# Groups picker: synthetic learner check

2026-12-03 · `?seedStudy=groups` · Chrome · 700×850 viewport

## Scope and limitations

This was an expert-model UI walkthrough of the supplied synthetic fixture, not a human learning study. Assigned profile: remembers Pigeonetics and appearance versus hidden alleles, but can lose track of generations in long lists. Task instructions supplied the desired sources and sequence. No confusion was deliberately manufactured. Only rendered UI, screenshots, and accessibility text were used; no source, storage, network, other tabs, or other reports were inspected. Viewport override was reset and the created tab closed afterward.

## Observed task results

1. Selected the **Original wrinkled green starter** as other parent in the initially expanded Original seeds section. Opened **From Cross 2**, then selected **wrinkled yellow, Cross 2 · seed 1** as first parent. These were distinct source labels, including “Original” for the starter.
2. Scrolled down to see the complete Cross 2 section. Its two saved round-yellow individuals were **Cross 2 · seed 2** and **Cross 2 · seed 5**. The UI supplied individual seed numbers and the statement, “Appearance does not tell you whether their hidden genes match.” It supports concluding that their appearances match and they are separate individuals; it does not establish whether their genes match. No genotype comparison was available in the observed task surface.
3. Selected first-parent and other-parent buttons on **Cross 2 · seed 2**. Both buttons became checked/dark green. Accessibility text also reported **Same individual · self-pollination**. I used the two row buttons rather than the convenience button above the list.
4. Expanded **Save another pea from a harvest**, then scrolled farther down to its save button. Clicking **Save another round yellow seed from Cross 2** appended **Cross 2 · seed 6** in the already expanded group, changed the count from five to six, and left both checked contributions on seed 2. The new row was visible without returning to another screen. The status explicitly said the parent choices were unchanged.
5. Opened **From your custom crosses** and chose **wrinkled yellow, Custom cross 1 · seed 1** as first parent. Other parent remained **round yellow, Cross 2 · seed 2**. Scrolled to the top to visually verify both source labels in the summary, then back down to **Use these parents**. Result: **Ready: Custom cross 1 · seed 1 × Cross 2 · seed 2**.

## Navigation, verification, and friction

No identity mistakes or recovery were observed. Origin accordions narrowed the search, and every row repeated its source and individual number. Same-appearance individuals remained distinguishable by seed number. Checked row buttons gave clear local feedback.

The main cost was vertical travel: opening Cross 2 pushed most of its rows below the viewport; revealing the harvest button required another downward scroll; verifying the final pair in the top summary required scrolling up and back down. The summary was not visible beside the lower custom-cross choices or the final action. This makes checking the unchanged other parent depend on memory or a return trip. The explicit final Ready message repaired that verification gap after use.

At this size, row text and two contribution buttons fit without observed clipping or horizontal scrolling. The group count combines Custom cross 1 and Custom cross 2; the repeated row source labels were necessary to distinguish them. The appearance/genes explanation sits beneath all groups, so it was initially below the viewport. These are interface observations, not evidence that actual learners would forget sources or learn inheritance.
