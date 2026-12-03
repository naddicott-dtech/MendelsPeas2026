# Mendel's Peas 2026 — initial proposal

Updated 2026-12-02. Historical planning record. Neal subsequently authorized implementation and virtual testing; see SPEC.md for the current specification and teacher corrections from live review. Details below that conflict with SPEC.md are superseded.

## Teacher decisions and context

- Build toward a modern, self-contained web-native replacement for the Scratch activity plus Google Forms. Several stages and a final report students can copy/paste into a document are desirable. OsmosisCaseStudy is an acceptable deployment/hosting reference.
- Target **60 minutes**, including the learning/debrief currently spread over about 1.5–2 days.
- Students have **not learned Punnett squares**. They play Pigeonetics the previous day: select the allele passed on with a click, sometimes planning across several generations to obtain a target cross. Alleles are mentioned, but understanding should be retaught or supported through question-mark help buttons and a mini-glossary.
- Neal's bridge: peas work like Pigeonetics, but students choose parents instead of manually choosing which allele enters an egg. Transmission is random, giving a somewhat more realistic inheritance simulation.
- Preserve the productive misconception that green grocery-store peas are common, so green must be dominant. Initial guesses are often wrong; Neal values the resulting investigation.
- Original core goal: analyze and interpret simulation data to infer the genes of the original peas. Honors also explores linkage, mapping, and recombination frequency.
- Neal does not want a literal port of the nested Scratch conditionals. Use the predecessors to recover intended behavior, express it in pseudocode, and design a modern architecture.
- No current grading rubric for this revised activity has been specified. The old custom-cross prompt's reference to a level 4 is historical, not an adopted scoring rule for this version.
- Neal rejected student-facing individual IDs such as A/B/C/D: they compete with allele letters and increase cognitive load. Use Cross 1 / Cross 2 / Cross 3 and arrows showing which actual seeds were selected. Internal IDs may still preserve individual identity.
- Cognitive-load priority: make the familiar biological sequence easy to chunk (seed is planted, grows, flowers, and produces offspring seeds), reserving working memory for inferring the genetic information inside peas. Borrow Pigeonetics' visual continuity and interaction language.
- Incorporate the former next-day debrief into the lesson flow. Neal supplied three cross diagrams and clipped debrief text in chat on 2026-12-02; the earlier text-only Forms did not include those diagrams.
- Honors should be integrated into the same app, following the appealing bundling of an honors-only activity in OsmosisCaseStudy. Neal reports that the osmosis math-practice page itself was not very effective; do not treat its instructional effectiveness as established or simply duplicate that page pattern.
- Historical honors assignment, supplied 2026-12-02: explore linked versus unlinked inheritance using an F1 hybrid from true-breeding lines crossed to a homozygous recessive tester; read Khan Academy linkage/mapping and complete practice; advanced work selects RF other than 10, 0, or 50, generates data, calculates RF, and explains agreement with the setting. Preserve this experimental/calculation intent while proposing an integrated delivery. Historical screenshot/photo submission and the reference to a rubric 4 are not automatically new app requirements.
- **Branching agreed, 2026-12-02:** regular students do custom crosses; honors students do the RF investigation in that slot. Honors students must also be able to explore custom crosses optionally. The underlying two-trait simulator remains general enough to breed across multiple generations and reach any genotype/cross combination supported by the starting alleles; guided lesson stages must not hard-code or restrict the engine to a few prescribed crosses.
- Neal clarified that Scratch's shape/flower linkage was an authored teaching choice, motivated by available flower sprites, not a claim to reproduce the empirical Mendelian chromosome map. Preserve this distinction without treating the predecessor as an attempted historical reconstruction.

### Teacher suggestions still under discussion

- Zoom into fertilization in a flower; show a hidden `?` contribution from each parent, potentially using pie-slice representations like Pigeonetics.
- Use subtle coordinated motion to direct attention, following the way Pigeonetics' allele letters move with the pigeons' head bobs. Exact representation and animation remain proposals, not implementation requirements.
- Replace flower color with **plant height**, using T/t for tall/short in student-facing notation. Neal proposed this because new assets remove the old sprite constraint. Assistant recommends it for visual clarity and continuity with plant growth; final trait selection is still under discussion. Adjustable linkage remains a declared teaching-model assumption, not a historical-map claim.

## Proposed instructional spine

**Choose parents → predict → sample random offspring → compare with the prediction → revise a model → test it with another cross.**

Begin with the familiar Pigeonetics mechanism, but change who controls allele selection. A brief animation can show each parent contributing one of its two copies without exposing the pea parents' actual alleles. Students control the experiment, not the outcome of each transmission.

Ask for an initial dominance hypothesis before any help that could resolve it. Explain dominance with an unrelated or neutral example: appearance when two different versions occur together. Do not define it as common, stronger, better, or more likely to be inherited. Avoid revealing that yellow or round is dominant through labels or uppercase letters at the outset.

Use a continuous seed-to-plant-to-offspring scene as the primary interface. Reveal allele-model controls when the reasoning requires them rather than surrounding the garden with permanent panels. A Punnett square is not a prerequisite. A short guided single-trait square and later translation of student notation to conventional letters have been proposed but not agreed. Preserve students' original hypotheses and later revisions.

## Proposed 60-minute sequence

These are design budgets, not measured completion times. Verify through a timed play-through and classroom pilot.

| Stage | Minutes | Thinking and evidence |
|---|---:|---|
| 1. From pigeons to peas | 5 | Brief bridge; predict which appearances will show when versions differ; record initial reasoning, including commonness if chosen. |
| 2. Investigate the starting seeds | 7 | Cross each starter with itself, sample a small batch then enlarge it, and decide which appears true breeding for both traits. Treat a small uniform sample as evidence, not absolute proof. |
| 3. Cross the two starters | 12 | Predict color and shape separately, collect about 100 offspring in batches, and explain why color splits while shape does not. Save one offspring of each color with its ancestry. Embed the dominance checkpoint. |
| 4. Test the model | 15 | Cross each saved offspring type with the wrinkled green starter. Predict before each experiment; compare results and revise allele models. Embed notation/transmission support and a comparison of predictions with finite samples. |
| 5. Design a new cross | 12 | Choose actual saved peas, predict a different expected pattern, run the cross, and explain what the result says about the model. |
| 6. Explain and export | 9 | Infer starting genotypes with evidence from named crosses; explain one revision and the difference between expected proportion and finite sample. Copy/download report. |

If timing fails, shorten repeated setup/writing first. Protect the student-designed cross and the synthesis. A second full honors investigation should not simply be appended to this 60-minute core.

## Proposed interface and time savings

- One active cross is the primary scene. Present one immediate decision at a time; keep the relevant prediction beside its result when comparing them. Notebook/history can expand when needed instead of competing with the garden throughout.
- Brief grow/flower/pollinate/harvest sequence to retain the biological context; then batch sampling (for example 10 and 100) instead of a click for each pea.
- Random inheritance with genuine sampling variation. Do not force exactly 50:50 or 3:1; do not mark a plausible sample wrong because it misses an exact ratio.
- Automatic counts, percentages, sample size, and saved experiment history. Show both separate trait totals and joint phenotype categories where relevant.
- Saved peas are persistent individual records, with inherited genotype and parentage. Identical appearances do not imply identical hidden genotypes, especially after custom crosses.
- Automatic family tree organized by numbered crosses, with arrows from selected offspring to their new parent positions. Use a small seed thumbnail and wording such as “from Cross 1” only as needed. Never add A/B/C/D individual labels. Do not require students to reconstruct provenance on paper.
- Question-mark help for allele, two copies, inheritance, dominant/recessive, true breeding, and expected proportions. Help should be available without a forced tutorial or disclosure of mystery pea genotypes.
- Keyboard/touch alternatives to dragging; text/shape labels as well as color; reduced motion; Chromebook layout.
- Preserve first predictions, later revisions, selected parents, outcomes, and substantive explanations. Avoid a prose requirement for every harvest batch.
- Autosave in this browser, visible resume/start-new choice on shared devices, plain-text copy/download report. Export should remain available even if some work is incomplete, with missing sections labeled honestly.
- Clear completion state and clearly optional further exploration, following the osmosis lesson about students unnecessarily repeating trials after meeting the goal.

### Proposed visual sequence after Pigeonetics review

1. Select the parent seeds. In Cross 2/3, show the relevant saved seeds from Cross 1 above the new pots; selecting one traces its origin and moves it to the pot. The original wrinkled-green starter is selected from the starting stock, with its source made clear. The selected offspring retains its own hidden genotype internally.
2. Plant and grow. The same seed becomes a plant in place; show seed → sprout → flowering plant as a brief continuous transition. Reserve space so growth does not move controls unexpectedly.
3. Zoom into a flower. Show pollen from one plant meeting an egg in the other's flower. Both parents contribute genetic information; this is not a mixing of the parents' visible colors or shapes.
4. Optional representation under discussion: each parental contribution is a small divided token with one slice for shape and one for color, both marked `?`. Bring two contributions together while preserving the fact that the new seed receives one allele per gene from each parent. The complete parental allele sets remain with the plants; moving tokens represent transmitted copies, not depleted genes. Do not expose hidden genotype through token colors, proportions, or different animations.
5. Follow the fertilized ovule into an offspring seed, then pull back to the pod and a small harvest. Make the generational transition explicit: the pea being harvested is the offspring and may itself be planted later.
6. After the first detailed walkthrough, allow batch harvests and a replay option. Independently sample inheritance for each offspring seed; the illustrated fertilization is one example, not a single allele choice applied to an entire pod or batch.
7. Use short, purposeful flower/token movement to cue the current action. Avoid continuous bouncing across multiple objects. Honor reduced motion and retain static source arrows/captions so understanding does not depend on catching motion.

This replaces the letter-labeled pedigree mockup as a design direction. The earlier conversation visualization is an obsolete exploratory sketch, not an approved interface.

### Embedded debrief guardrails

- After self-crossing, distinguish evidence of matching allele copies (homozygous) from evidence that an appearance is recessive. True breeding alone does not settle uppercase versus lowercase.
- Preserve alternative dominance hypotheses and internally consistent notation until students use crosses to revise them. Keep observed outcomes separate from predictions calculated from the student's proposed model.
- Reveal the shared two-locus genotype of wrinkled-green peas only after the recessive relationships are established. Identical genotype at these loci does not mean identical individual or entire genome.
- Do not turn the clipped debrief into an unreviewed transcript. Repair incomplete text and qualify ratio claims, especially linkage, during content authoring.

## Proposed report

Concise, readable evidence: initial hypothesis; each cross's parent identities/ancestry, prediction, sample size and observed counts; initial and revised allele models; the custom-cross rationale and result; final claim about the starting peas supported by specific data.

Generated tables document the experiment; student explanations document reasoning. The browser report supports review of activity and understanding but is editable and does not certify authorship. Do not invent an anti-cheating guarantee or a new mastery rubric.

## Honors direction

Use a shared inheritance engine and an integrated honors-only investigation in the same app and report. The inspected honors predecessor has a different starting setup: both starters are true breeding across three traits, and shape is linked to flower color while pea color is independently inherited. Do not silently change the core starter's genotype to create this setup.

**Current proposed replacement:** height instead of flower color. The sequence below uses T/t as the working proposal; flower-color references in SOURCE-REVIEW.md remain historical observations and must not be rewritten as if Scratch used height. Model shape + height as the adjustable linked pair and keep pea color independently assorting. Explicitly describe the linkage arrangement as configurable in this teaching model.

Show tall and short plants at the same mature stage, on the same ground line and visual scale, with equally mature flowers/pods. Prefer differences in stem/internode length to shrinking the entire plant, its leaves, or its flowers. Do not let growth duration, nutrition, yield, or animation speed vary with height unless deliberately designed later. Height should not be scored from the seed appearance; show growth before revealing it. Keep core two-trait plants visually uniform for height so a third hidden puzzle is not introduced prematurely.

### Proposed honors investigation: why do some combinations stay together?

Keep experiment, explanation, and calculation in the same scene. Avoid a detached math-practice page. In this branch students can see established allele models/chromosome phase; the core dominance mystery has already been addressed.

1. **Establish the source cross.** Supply a compact, explicit ancestry view of the new true-breeding lines and their F1 hybrid, rather than repeating the entire initial investigation. With the proposed height substitution, the hybrid is RrYyTt with linked phase RT/rt in teacher notation. Do not require additional individual-letter IDs. Identify the tester as homozygous recessive for all three modeled traits: wrinkled green seeds growing into short plants.
2. **Notice linkage.** Predict outcomes of the hybrid testcross and collect a batch. Using the same offspring, compare shape + pea color with shape + height in two selectable table views, one at a time. The former provides an independently assorting comparison; the latter reveals unequal paired-trait frequencies at an intermediate RF. Focus the prompt on combinations, since single-trait totals can both be near 1:1 while linkage remains visible in joint counts. Height is observed after the offspring grow, not as an externally visible feature of an ungerminated seed; condense this growth into one batch transition. Pair a clear mature-plant silhouette with the seed-shape mark for each category, rather than relying on extra letter codes.
3. **Explain the pattern.** Briefly animate the two loci traveling together on a chromosome and a recombinant gamete arising through crossing over. Connect this to the existing parental-contribution animation. Let students identify the parental combinations from the founding lines and select the recombinant offspring categories; do not define recombinant solely as whichever categories happen to be rarest in a sample.
4. **Calculate from this experiment.** Keep the selected categories and their counts beside an editable expression: (recombinant category count + recombinant category count) / total offspring × 100. Students enter the numerator/denominator/result. Separate arithmetic feedback from category-selection feedback. Display the same counts during the calculation; do not make students retype the complete data table or photograph scratch work as an interface requirement.
5. **Advanced experiment.** Let students choose a non-default RF (not 10, 0, or 50), explicitly preserve that setting, predict the effect, and collect a fresh testcross batch. Record the chosen setting separately from the RF they calculate from observed counts. Use larger batches, such as 500–1,000, without hundreds of animation cycles. Ask why estimated RF differs from the setting and how a larger sample might affect that difference. A difference is not automatically an error; preserve random variation and avoid exact-match success gates.
6. **Map interpretation and report.** Show a simple two-locus map and ask what the RF estimate implies about linkage; use low-RF examples for the elementary percent-to-map-unit approximation and explain its limits during content authoring. Append chosen cross/phase, data, recombinant classification, calculation, configured RF, observed estimate, and interpretation to the same report. The external Khan reading/practice can remain an optional resource; their full replacement is a proposal, not an adopted decision.

The initial observation can hide the configured RF until students interpret the pattern. The advanced experiment must expose it so they can deliberately choose a value, as in Neal's existing assignment. Optional endpoint comparisons at 0% and 50% should not become extra required experiments by default.

Keep distinction between two loci inherited together and “the same gene”; RF 0 does not make two genes one gene. At the other endpoint, 50% does not establish that loci are on different chromosomes. Model phase explicitly. A full three-point mapping investigation would require additional design; it is not established by the third independently assorting trait in this predecessor.

### Branching agreed; timing still to validate

Honors students use the experiment-design slot for the RF investigation; regular students use it for an ordinary custom cross. Neal accepted this branching, provided honors students can optionally explore custom crosses as well. Target about 12–15 minutes for a concise honors branch, to be verified in a timed play-through. Label it Honors only and offer it as optional exploration after the standard report for others.

### Open breeding garden — agreed capability, proposed interface details

- Keep the full two-trait garden available to both routes. Guided requirements define when the assigned work is complete, not which crosses the engine permits.
- Preserve the original starting stock and the student's saved descendants; support self-pollination, arbitrary parent pairs, and repeated generations. Do not impose a lesson-based generation limit.
- Keep individual inherited genotypes and ancestry internally even when two saved seeds look identical. Students can select by originating cross and position/thumbnail; do not reintroduce A/B/C/D labels.
- All nine two-locus genotype combinations should be reachable from the original stock through valid inheritance, and the engine should support any pairing of the resulting genotypes. This is an engine acceptance target; selecting a particular hidden genotype still requires inference/testing rather than an early genotype reveal.
- Clearly separate **required work complete / copy report** from **keep exploring**. Optional custom crosses must not become an accidental honors completion gate.
- Preserve completed required experiments and report evidence when students explore further. Optional experiments may be appended separately; changing an RF setting must not rewrite earlier experiments or alter the independent two-trait garden's rules.

## Technical direction, proposed

Reuse OsmosisCaseStudy's architecture patterns: Vite, TypeScript, Preact, staged UI, local persistence, pure simulation engine, and plain-text report. This is a project-local proposal, not a recommendation to upgrade the reference project's dependencies.

The engine should generate gametes and offspring rather than hard-code outcomes for each prescribed cross. Store two alleles per locus and, for linkage, chromosome phase. Keep scientific expectation calculations separate from the student's hypothesis and random observed sample.

Conceptual model, not implementation:

```text
makeGamete(parent, inheritanceRules, randomSource)
  choose one allele per independently assorting locus
  for linked loci, choose a chromosome and apply the modeled recombination rule
  return one copy of each locus

cross(parentA, parentB)
  gameteA = makeGamete(parentA)
  gameteB = makeGamete(parentB)
  offspring = combine(gameteA, gameteB)
  derive appearance from offspring genotype and dominance rules
  retain offspring identity and both parent identities
```

Represent inheritance rules and dominance rules separately from interface labels, instructional stages, student hypotheses, and report formatting. The Scratch conditionals are evidence for behavior, not code to translate line by line.

Use a reproducible random seed internally for debugging, without turning a run ID into a claim of submission authenticity. Test inheritance invariants, known crosses, linked phase, RF endpoints, individual saved-seed persistence, ancestry, and report fidelity; check finite sampling statistically without flaky exact-count assertions.

Deploy eventually as a separate GitHub Pages project. No backend is needed for the proposed core. Keep responses local until the student copies/downloads and submits them. GitHub's ordinary hosting logs are separate from app response collection.

## Next build decision

Agree on the core flow and honors scope, then build one complete vertical slice: starting seeds → predictions → one cross → saved results → report. Validate the random inheritance model and the discovery experience before expanding to all stages or polishing art.
