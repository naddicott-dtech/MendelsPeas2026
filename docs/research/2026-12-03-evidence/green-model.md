# Synthetic learner walkthrough: green-model profile

Date: 2026-12-03. Trial: `evidence-green-1203`; study seed: `913`.

This is a synthetic UI walkthrough by an AI role-playing a learner. It is not a human student observation or evidence of human learning. All learner text below is synthetic. No student records, source files, application state, storage, network responses, or bundles were read. Only the isolated trial tab's visible UI/AX text, rendered DOM controls, and screenshots informed the walkthrough. Stopped on the first custom-investigation screen.

## Scripted starting conditions

The supplied profile had played Pigeonetics and knew that each parent gives one copy. It favored green dominance because grocery peas are usually green, overtrusted a matching ratio, read instructions, and used optional help only when stuck. Cross 2 was prescribed as round dominant R/r, green dominant G/g, selected yellow child Rr/gg, original wrinkled green parent rr/Gg. That deliberately wrong model predicts halves. These conditions are inputs to this walkthrough, not findings about learners.

## Observed route and submitted hypotheses

- Begin: chose Green and wrote, “Most peas I see in the grocery store are green, so I think green is dominant.” Intro explicitly connects yesterday's pigeon allele choice to choosing parents today; chance chooses what they pass on. No optional help opened.
- Yellow starter self-cross: predicted all round/all yellow. First ten were 10 round, 8 yellow/2 green. At 100: 100 round, 72 yellow/28 green. I noticed color did not breed true, but did not yet convert that into a dominance revision. This is a plausible role-play decision, not evidence that the interface caused a learner to overlook an implication.
- Green starter self-cross: predicted all wrinkled/all green. Ten and 100 were entirely wrinkled green. At comparison, wrote that green starter appeared true breeding for both traits and contrasted it with the yellow starter's 72/28 color split.
- Cross 1: original round yellow × original wrinkled green. Predicted all round/about half color. Ten: all round, 6 yellow/4 green. At 100: all round, 57 yellow/43 green. Submitted explanation cited the near-half colors and one copy from each parent, while still leaving dominance unresolved.
- Cross 2: entered the supplied wrong model Rr/gg × rr/Gg with R=round and G=green. The interface accepted the hypothesis and explicitly called the animated Punnett results “YOUR HYPOTHESIS · NOT REVEALED PLANT GENES.” The prediction was 50% round and 50% yellow. First ten: 6 round/4 wrinkled, 5 yellow/5 green. At 100: 53 round/47 wrinkled, 52 yellow/48 green. This superficially supported the supplied model.
- Keep/revise checkpoint: chose Revise, retained round dominance, changed color to Yellow/Y/y. The visible earlier evidence persuaded the role-play: a yellow parent assigned gg cannot supply a G to the green offspring in its self-cross when each parent passes one copy. Submitted reason explicitly contrasted the matching Cross 2 ratio with the yellow starter's 28 green offspring. This inference used the profile's supplied one-copy knowledge and the UI's displayed allele key/contribution rule; it did not use an answer key or optional help.
- Cross 3: selected green child of Cross 1 × same original wrinkled green starter. Revised key carried forward, but allele fields were blank. Entered Rr/yy × rr/yy. Ten: 4 round/6 wrinkled, all green. At 100: 51 round/49 wrinkled, all green. No further revision needed.
- Integrated debrief: identified ORIGINAL starters as RR/Yy × rr/yy before opening any help or walkthrough. The check said, “This starter model explains the guided patterns. Next, connect the letters to your evidence.” It then restated that yellow starter passes Y or y, green starter passes y, and each plant passes only one of two copies. Wrote an explanation using the yellow self-cross, green self-cross, Cross 1, and Cross 3. Recorded it, then chose the custom investigation.
- Stop screen: “What will you grow next?” with seed collection, original starters/saved Cross 1 seeds, parent choices, disabled Use these parents, and disabled Build my report. No custom choices made.

## Checkpoint: actual visible support and layout

The checkpoint's headline was “Before Cross 3: keep or revise?” It explicitly said a matching result supports a model but one cross can fit more than one explanation, and directed comparison with earlier evidence. The recorded Cross 2 model was expanded, spelling out R=round, G=green, Parent 1 Rrgg and Parent 2 rrGg, plus the half prediction. Three evidence cards repeated the yellow starter self-cross, green starter self-cross, and Cross 2 results.

The screenshot at the reason field showed all three cards immediately above the two decision radios. The actual numbers were legible and in parallel positions. In this run the old starter evidence was noticed precisely because it was repeated here; no navigation back to Starting seeds was needed. The reason text was placed directly below the decision, followed by the sample-size question and Continue. The placeholder welcomed a specific uncertainty, and the instructions made clear that Continue records the decision and Cross 3 still requires a new child's allele pairs.

I initially saw the harvest/data tables in the viewport, with the checkpoint below. Focusing the review field brought the cards and decisions into view. There is meaningful vertical travel: harvest image, tables, optional controls, then checkpoint. Semantic DOM access makes this easier than purely visual scrolling, so this walkthrough cannot estimate human scrolling burden. Visually, the checkpoint itself was orderly; the whole result page is long.

## Integrated debrief: actual visible support and layout

The debrief said to explain the two original starters and explicitly warned these were not the Cross 2 or Cross 3 children. Five result cards placed all guided evidence together. Screenshot inspection showed these five narrow cards in one row above two side-by-side parent fieldsets. The original parent labels and yellow/green icons were directly on those fieldsets. This was enough to distinguish original RR yellow from Rr children in this role-play; no actual parent-identity mistake occurred.

The screenshot after checking showed a clear green feedback panel, then a collapsed “Walk me through the evidence.” I did not open the walkthrough because I was not stuck. The required short explanation appeared after a successful model check. The next action was explicit: Record my explanation remained disabled until text existed; recording replaced the form with “Your evidence-based model is recorded,” displayed the original pairs and explanation, and enabled Choose your investigation.

The final writing prompt partially repeated the checkpoint's keep/change reasoning. For this profile, it still had a distinct purpose: checkpoint reasoning reconsidered a key from earlier color evidence, while final reasoning required one model of the ORIGINAL starters, both traits, a starter test, and a later cross. The wording made that added scope visible. Potential human experience of redundancy is speculation; the run demonstrates only that the two stages can elicit different synthetic explanations. Record then Choose was clear because the first action visibly changed the debrief to a completed summary, and the second moved stages.

## Required-action gates inspected

No disabled control was bypassed. I checked enabled/disabled state through the visible control surface rather than forcing clicks or altering the DOM.

- Plant this seed was disabled before the initial starter predictions, with “Make both predictions first.”
- Cross the two starters was disabled before the true-breeding explanation, with a comparison/explanation instruction.
- Cross 1 Continue was visibly disabled before its explanation.
- Cross 2 Plant was visibly disabled until dominance choices and all four pairs were present. The changing Next message named the next required field.
- Checkpoint Continue was inspected disabled before a decision/reasons. After selecting revise, entering revised key and both written responses, it became enabled.
- Debrief Check was disabled with blank pairs; Choose your investigation was disabled before checking.
- After a successful check, Choose remained disabled and Record my explanation was disabled before text. Record became enabled after text. Choose enabled only after recording.

These are observed gates on this route. I did not test minimal text acceptance, inaccurate explanations, or alternate invalid pair formats.

## Clarity and friction findings

Observed strengths:

1. The checkpoint supplied a real reason to reconsider an attractive matching ratio. The nearby old evidence plus full wrong model was sufficient for this synthetic profile to revise without opening help.
2. Parent origin language was explicit throughout: original starters in Cross 1; child of Cross 1 becoming a parent in Cross 2/3; original green starter reused; original starters again in the debrief. No actual identity confusion in this run.
3. The Punnett display distinguished proposed letters from hidden real genes, and stated equal pairings, one contribution per parent, and prediction versus actual test.
4. Biological actions had clear next buttons at each stage: plant, grow, pollinate, collect ten, collect ninety. Focus moved to next controls or data headings after actions. Sample tables retained first ten beside all 100 and explained that the larger sample includes the first ten.
5. Revised dominance choices carried into Cross 3, while new genotype fields remained blank, matching the instruction that a different child needs its own allele pairs.
6. Debrief check feedback and the completed explanation summary made the final two-button sequence understandable.

Observed friction / limits:

1. Long harvest/result screens place decisions below several sections; screenshots were needed to assess the visual relationship, and role-play with DOM controls understates a human's navigation effort.
2. At desktop width, five final evidence cards are narrower than the checkpoint's three cards, though their labels and counts remained readable in the inspected screenshot.
3. A tool attempt to address the recorded-model disclosure as a button did not match, and the supplied #review-revise selector did not match; selecting its visible radio label worked. These are automation locator mismatches, not demonstrated user-facing product blockers.
4. No optional help was needed on this successful revision route. Consequently, this run does not evaluate whether help can recover a learner who keeps green, confuses parents, or cannot infer allele pairs.
5. The agent's ability to infer RR and Yy from evidence is not a measurement of actual learner readiness. This synthetic route establishes that coherent explanation and recovery are supported by visible UI; it cannot establish learning effectiveness, typical completion time, or error frequency.

No blocking product defect was encountered. Completed the full guided route and debrief, stopping at custom investigation as requested.
