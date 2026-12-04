# Optional recombinant gamete example — 2026-12-04

Implemented a collapsed three-panel visual after the honors linkage reveal: exchange/possible gametes → one Ryt pollen contribution → tester egg ryt → Rr yy tt, a round green seed that grows into a short plant. Students can move freely among panels; there is no answer field, writing requirement, completion flag, new sample, or report entry.

Teacher-supplied Khan Academy screenshots informed a refinement: show four shape–height combinations with expected percentages that update with RF, highlight Rt for the chosen path, emphasize the R–T crossover interval, and retain founder ancestry colors through fertilization. Gold/teal provides stronger separation than the earlier pale colors. All drawings and organisms remain original pea SVGs. Color-gene contributions remain explicitly independent, and expected shares are distinguished from actual collected offspring. AtRF0 the example says that the recombinant path is not sampled by the current setting.

## Fresh learner evidence

One no-history agent tried the original three-panel implementation through root-relayed real screenshots/DOM at700×850. It already understood recombinant gametes and disclosed more biology knowledge than assumed for the lesson. It chose the optional controls, accurately read the exchange as reassortment of existing alleles rather than mutation, read Ryt as one allele of each gene on two illustrated chromosomes, and traced the tester contribution into the correct offspring/group.

After root closed the page, learner correctly handled a changed contribution: rYT + ryt → rr Yy Tt, wrinkled yellow tall. It explained that RF changes how often contributions occur, not the resulting genotype for a specified gamete/egg pair, and correctly said the illustration adds no offspring to the experiment. This supports coherence and transfer for a knowledgeable synthetic learner; it does not establish learning by a struggling human or mastery of meiosis.

The learner identified one concrete visual issue: founder colors changed meaning in the final table. Fixed by retaining founder colors instead of recoloring alleles by pollen/egg role. In a follow-up of the same learner after the teacher-reference refinement, it confirmed the colors now match and correctly read24.5% as the Rt group with either color allele, not specifically the Ryt branch. This follow-up is not a fresh independent trial. No student-facing change occurred during the initial run; all refinements followed the closed-page probe.

## Verification and limits

186 tests and production build pass. New tests check that the illustrated gamete is possible under the actual engine at RF1/49 and absent at0, tester contribution is fixed, the seed/phenotype match inheritance, and the four displayed shares match engine probabilities and total100% at0/1/49/50. Existing reveal-boundary and report preservation tests remain passing. Root verified identical copyable reports before and after viewing the example; no extra optional experiment was started.

Root UI QA verified all panels at actual700×850, zero-RF wording, final four-gamete layout, and consistent allele colors. Root supplied facilitated scrolling/clicks, so this is not independent navigation or classroom timing evidence. Teacher session unchanged. Trial namespaces: `checkpoint-gamete-student-1204` (initial learner), `checkpoint-gamete-qa-1204` (root QA). Both tabs closed; viewport restored.

[Protocol](PROTOCOL.md) · [Exact observations](OBSERVATIONS.md) · [Final four gametes](final-four-gametes-49.png) · [Final offspring](final-offspring.png) · [Crossover interval](final-interval-49.png).
