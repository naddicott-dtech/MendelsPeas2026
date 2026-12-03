# Source review — 2026-12-02

Scope: public Scratch UI and selected code blocks via computer use; screened local teacher context and OsmosisCaseStudy source. Neither Scratch project was edited or saved. No Google Form response retrieval. This was a focused review, not a complete code audit or timed classroom trial.

## Core Scratch simulation

Source: https://scratch.mit.edu/projects/43261172/
Editor inspected: https://scratch.mit.edu/projects/43261172/editor/

- Played the starting cross through planting, growth, flowering, pods, and a small harvest. Observed five round offspring: two yellow, three green. This tiny sample illustrates the interaction, not statistical validation.
- Instructions describe two pots, repeated harvest clicks, four saved-seed positions, and a reset of counts/extra offspring. Attempted saving via automated dragging was not conclusively successful; do not claim the saved-seed path was fully tested.
- Inspected `RRYy`, `rryy2`, `Seed`, and selected `Plant 2` blocks.
- Yellow round starter initializes shape to `11` and color to `12`; green wrinkled starter initializes both to `22`. Seed phenotype code treats `11` or `12` as dominant appearance and `22` as recessive. Conventional translation: **RRYy × rryy**.
- Offspring shape and color are sampled separately with random choices for relevant genotype combinations. Actual genotype states exist beyond phenotype.
- Stage displays separate Round/Wrinkled and Yellow/Green totals.

### Derived expectations, not observed large-sample results

| Cross | Expected shape | Expected color |
|---|---|---|
| RRYy self-cross | All round | 3 yellow : 1 green |
| rryy self-cross | All wrinkled | All green |
| RRYy × rryy | All round | 1 yellow : 1 green |
| Yellow child RrYy × rryy | 1 round : 1 wrinkled | 1 yellow : 1 green |
| Green child Rryy × rryy | 1 round : 1 wrinkled | All green |
| Example custom cross: RrYy × RrYy | 3 round : 1 wrinkled | 3 yellow : 1 green |

The yellow-child testcross yields four joint phenotypes with expected equal frequencies under the model. The example custom cross has expected joint proportions 9:3:3:1. These are teacher-facing notes; exposing them at the start would defeat the intended investigation.

## Honors Scratch simulation

Source: https://scratch.mit.edu/projects/367288279/
Editor inspected: https://scratch.mit.edu/projects/367288279/editor/

- Started the project and used `show links`; inspected starter and Seed code. Did not complete a large-sample testcross.
- Visible RF setting was 10. Additional displays included Purple/White, PurpleRound/PurpleWrinkled/WhiteRound/WhiteWrinkled, and RoundYellow/RoundGreen/WrinkledYellow/WrinkledGreen.
- Despite the starter sprite name `RRyy`, its initialization sets shape, pea color, and flower color all to `11`, with link map `1111`. Other starter sets all three to `22`, with link map `2222`. Use initialization rather than sprite name as evidence.
- Seed code samples pea color separately. It constructs parental gametes from linked maps, chooses intact or recombined pairs according to RF, then derives shape from positions 1/3 and flower color from positions 2/4 of the offspring map. Thus the linked pair is **shape + flower color**.
- Conventional description: RRYYPP × rryypp; hybrid RrYyPp with linked phase RP/rp, using P/p here as explanatory notation. This differs from the core simulation's heterozygous starting pea color.
- Page recommends making a hybrid and testcrossing to the wrinkled green white-flowered starter to calculate RF.
- Page describes 0% and 50% endpoints. A rewrite should refine “functionally the same gene” at 0% into distinct loci co-inherited in the model, and avoid equating RF with unrestricted physical distance.
- Teacher clarification, 2026-12-02: flower color was selected because suitable flower sprites already existed. The modeled shape/flower linkage was not intended as a claim to reproduce Mendel's empirical chromosome map. Neal has proposed tall/short as a replacement trait now that new assets can be created. Keep this proposed new design separate from observations of the original.

## User-supplied 2025 Forms

Provenance: text pasted by Neal into the 2026-12-02 chat; source Form URLs were not supplied. No form definitions or responses fetched. Three pedigree screenshots were subsequently supplied in chat and visually reviewed: first cross shows the two starters; second uses a yellow round offspring with a wrinkled green pea; third uses a green round offspring with a wrinkled green pea. They show branching ancestry but do not explicitly label the repeated starter's identity. The clipped next-day debrief text was also supplied; use it as instructional context rather than a complete transcription.

- Part A: self-cross starters to identify true breeding; predict starter cross's shape/color; gather roughly 100 offspring; compare with prediction and explain using the Pigeon game; save one offspring of each color.
- Part B: choose dominance-dependent shorthand; hypothesize genotypes and predicted proportions for yellow-child × wrinkled-green starter, then green-child × wrinkled-green starter; gather roughly 100 each; assess consistency with hypotheses. Finally design a cross with different proportions and document ancestry/genotypes.
- Part C: repeats/develops the custom-cross task, explanation of parental letters against offspring proportions, and final data-table/family-tree submission.
- Original wording has inconsistencies/typos and different paper/digital directions. Preserve the reasoning rather than reproduce the Forms' procedural duplication.

## OsmosisCaseStudy reference

Local source: `../../../OsmosisCaseStudy/` relative to this folder.
Live source: https://naddicott-dtech.github.io/OsmosisCaseStudy/
Repository documented by its agent guide: https://github.com/naddicott-dtech/OsmosisCaseStudy

Read screened PLAN.md, CLAUDE.md, package.json, src/report.ts, and .github/workflows/pages.yml. Local branch was `ship-now`; do not assume every local detail is deployed. The live report interface confirmed staged navigation and copy/download/print options. Existing browser-saved answers were encountered incidentally, not analyzed, copied into project notes, or used as evidence for the proposal; no saved work was reset.

- Vite + TypeScript + Preact; pure engine separated from UI; answers persist locally.
- Report code retains first hypotheses/checks, attempts, experiment choices/outcomes, final models, and explanations.
- Existing workflow builds/tests on main pushes and deploys dist to GitHub Pages through Actions.
- Teacher-reported osmosis lessons: repeated writing after every treatment round became frustrating; students continued optional trials after succeeding when the next step was unclear. Preserve meaningful reasoning while making the finish line explicit.
- Accessibility requirements include keyboard operation, reduced motion, labeled visualizations, and Chromebook performance.

## External references checked

- GitHub Pages static hosting and project URL conventions: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- NHGRI centimorgan glossary, for subsequent linkage terminology review: https://www.genome.gov/genetics-glossary/Centimorgan-cM

The final engine/model documentation will need a fuller biology-reference check, especially mapping assumptions and limits. No empirical pea chromosome map was verified; the Scratch linkage should be treated as an authored teaching model.

## Pigeonetics direct play-through

Source: https://learn.genetics.utah.edu/content/pigeons/pigeonetics/

Reviewed through computer use on 2026-12-02. Followed the introduction and completed the first breeding puzzle, selecting Z from one parent and W from the other, then hatching the female offspring and observing success. Entered the next puzzle; no later multi-generation or multi-trait puzzles were completed in this review.

Observed interaction: first select the parent pigeons, which brings enlarged allele-choice displays into the foreground; click the actual letters to contribute them to the offspring; the contributions move toward the egg; a Hatch action turns the egg into a pigeon. Parents, contributions, and offspring share a continuous visual scene, and the game leads attention with motion. This supports borrowing spatial continuity and progressive disclosure rather than copying its art or building a conventional permanently labeled pedigree dashboard.

Neal reports that later puzzles can span generations and uses the game's divided/pie-slice representation as a reference. He specifically highlighted letters moving with the pigeons' head bobs as an effective attention cue. Treat later-puzzle mechanics and the pie-slice reference as teacher-supplied context, not independently observed features of this limited play-through.

## Historical honors assignment supplied in chat

Neal supplied the instructions on 2026-12-02. They combine exploration in the advanced Scratch simulation, Khan reading and practice, then an advanced task setting RF to a value other than 10, 0, or 50 and verifying it through collected offspring data and a shown calculation. Screenshot/photo evidence was submitted in a Google Doc. References to Flex next week are historical wording, not a current schedule.

Exact supplied links:
- Reading: https://www.khanacademy.org/science/biology/classical-genetics/chromosomal-basis-of-genetics/a/linkage-mapping
- Practice: https://www.khanacademy.org/science/biology/classical-genetics/chromosomal-basis-of-genetics/e/recombination-frequency-and-gene-mapping

Both links were opened with web retrieval, but neither yielded readable page content. No individual practice items or current score interface were inspected. The proposal is based on Neal's supplied assignment and the independently inspected Scratch behavior, not a claimed review of Khan's current exercise set.

Teacher report: integrating honors into OsmosisCaseStudy was appealing, but its math-practice page was not very effective. The cause was not established. Embedding RF calculations directly alongside student-generated data is an assistant proposal, not a validated remedy.

## Optional genetics-help references, checked 2026-12-02

These support curiosity help, not new assessment expectations. Brief explanations are original paraphrases; no new clinical guidance is provided.

- [HGNC naming guidelines](https://www.genenames.org/about/guidelines/): uppercase/numeric human gene symbols are naming conventions.
- [NCBI BRCA1 record](https://www.ncbi.nlm.nih.gov/gene?cmd=Retrieve&list_uids=672): BRCA1 as one gene symbol; official search result checked (canonical gene page returned an access challenge).
- [GV-SOLAS notation recommendations, 2023](https://doi.org/10.1177/00236772231175727): a documented system using wt. [Article PDF](https://www.gv-solas.de/wp-content/uploads/2023/09/Dobrowolski-et-al-2023-nomenclature-for-standardized-designation-of-diploid-genotypes-in-genetically-modified.pdf) read; this is not a universal convention.
- [MGI nomenclature](https://www.informatics.jax.org/nomen/gene.shtml): wild-type + notation.
- [NCBI Blood Groups and Red Cell Antigens: ABO](https://www.ncbi.nlm.nih.gov/sites/books/NBK2267/): common A/B/O allele categories and codominance.
- [OpenStax inheritance patterns](https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits) and [gene interactions](https://openstax.org/books/biology-2e/pages/12-3-laws-of-inheritance): optional examples beyond complete dominance.
- [MedlinePlus penetrance and expressivity](https://medlineplus.gov/genetics/understanding/inheritance/penetranceexpressivity/): penetrance concerns expression among carriers, not transmission probability. Neal explicitly excludes remembering this term from Biology and Honors requirements.
