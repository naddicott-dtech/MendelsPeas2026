# Connected garden art review — 2026-12-03

## Reference and scope

User approved the proposed art/direct-interaction pass and requested a simple resemblance check with Luna, escalating NO/low-confidence YES results to root inspection. Luna was not exposed as an available model. User explicitly approved gpt-6.1-terra instead; serial review used low reasoning and compact structured replies. Only synthetic app screenshots and public botanical imagery were shared. No student records, source or browser state were given to the reviewer.

Photo reference: page 2 of [Manitoba Pulse & Soybean Growers, Field Pea Desiccation and Harvest Guide (May 2021)](https://manitobapulse.ca/wp-content/uploads/2021/05/Field-Pea-DESICCATION-Guide-_May-2021_Final.pdf). Root rendered it locally and inspected the full photographic table. Comparison focuses on orientation, attachment, relative scale, elongated outline and seed rows; the pot, simplified plant and open-pod cutaways are deliberate. Public reference is linked rather than republished in this repository.

## Serial comparisons

1. [First ten v1](first-ten-v1.png), [full harvest v1](full-harvest-v1.png): Terra YES, medium confidence. Correct dangling attachment and tapered pods/single seed row; pods large and regular relative to the reference’s denser plants.
2. Root independently inspected the discrepancy, reduced attached pods to 80% and varied angles/node spacing. [Full harvest v2](full-harvest-v2.png): Terra YES, medium confidence; proportions reasonably scaled, remaining simplification/orderliness noted.
3. [Mixed Cross 2, small window](mixed-cross-small.png) and [short honors parent, revised](honors-small-v2.png): Terra YES, medium confidence for each; no substantive anatomical/proportion mismatch requiring another fix. Root also spread the short plant’s branches after the [initial honors view](honors-small.png) showed pod crowding.

All results are visual similarity judgments, not validated biology instruction or evidence of student understanding. Root accepts the stylized proportions for this iteration. Five seeds per illustrated pod is an explicit display convention; the engine does not simulate pod size, yields or flower development. Mixed offspring and group ordering come from real sampled seed objects. The full honors puzzle/spoiler audit is still pending.

## Functional checks

See TESTING.md for keyboard, prediction gates, first-ten/next-ninety, donor-versus-egg-parent, exact pod/tray seed identity, pod pagination, reduced motion and narrow-viewport checks. Existing tests plus eight new meaningful garden checks total 151 passing tests. No new virtual-student navigation trial was run during this art pass.
