# Filter picker synthetic learner check

2026-12-03. Fresh Chrome tab; 700 × 850 viewport. UI only; no source, storage, network, other tabs, or agent notes inspected. Viewport restored and tab closed afterward.

## Task instructions and framing

The assigned profile remembered Pigeonetics and appearance versus hidden alleles, but could lose generation provenance in long lists. Tasks required selecting specified origins, comparing saved individuals, self-pollinating one, saving another, then replacing only the first parent with a Custom cross 1 descendant. This is an expert-model simulation, not observation of a human learner or evidence of learning.

## Observed task outcomes

1. Changed “Show seeds from” to **From Cross 2 (5)** and selected **wrinkled yellow, Cross 2 · seed 1** as first parent. Switched to **Original seeds (2)** and selected **Original wrinkled green starter** as other parent. The summary retained the first selection while the filter changed, making the cross-generation pair verifiable.
2. Returned to Cross 2. The two round-yellow individuals were **Cross 2 · seed 2** and **Cross 2 · seed 5**. Separate seed numbers establish distinct individuals. Shared appearance does not establish matching hidden genes; the UI explicitly says appearance does not tell whether hidden genes match. No genotype was displayed here.
3. Selected seed 2 as first parent, then used **Use the first seed for both**. Both summary entries read **Cross 2 · seed 2**, both row buttons were checked, and **Same individual · self-pollination** appeared.
4. Scrolled downward once to reach the harvest disclosure, opened it, and clicked **Save another round yellow seed from Cross 2**. The filter count became six; **Cross 2 · seed 6**, round yellow, appeared after seed 5 with neither contribution selected. Seed 2 retained both checkmarks and both summary entries. A status also said the parent choices were unchanged.
5. Changed to **From your custom crosses (3)**. Selected **wrinkled yellow, Custom cross 1 · seed 1** as first parent. Other parent remained **round yellow, Cross 2 · seed 2**; the self-pollination label disappeared. **Use these parents** produced **Ready: Custom cross 1 · seed 1 × Cross 2 · seed 2**.

## Navigation, recovery, and layout

No wrong seed, origin, or contribution was selected. Filters reduced provenance tracking to a short list, while the summary carried the hidden other-origin selection. Custom cross 1 and Custom cross 2 shared one category but each row named its specific cross.

At 700 × 850, five Cross 2 rows fit, but the harvest disclosure fell below the initial viewport once parents were selected. A downward scroll exposed it. Saving a sixth row shifted the viewport: the top of the parent summary became clipped, though seed identities and both selected row buttons remained visible. The shorter custom list brought the whole summary and final action back into view. No overlap or truncated row labels observed. The harvest action still specifically named Cross 2 while viewing custom seeds, which could require attention but was explicit.

Automation-only recovery: a label-based select locator failed; AX click/keyboard attempts did not change the filter. Reading the DOM exposed the combobox role; selecting by that role worked. This is not counted as learner confusion. Expertise, supplied task wording, and precise accessibility targeting likely reduced errors; no claim about actual students follows.
