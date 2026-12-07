# Synthetic learner trial — 2026-12-07

Completed Cross 3 through entry to Your investigation. No blocking application bug encountered. This is a synthetic UI trial, not evidence of student learning or learning efficacy.

## Conditions

- Fresh virtual learner: knows two copies per gene and one copy from each parent; uncertain about dominance; initially favors green because grocery peas are green.
- URL: `http://127.0.0.1:5173/?checkpointStudy=transitions&trial=checkpoint-lab-learner-1207`.
- Assigned prior work was supplied by the page; the tester did not perform it. No app source, hidden state, prior-trial files, or external biology sources read.
- IAB was unavailable to this agent. Parent approved dedicated Chrome fallback. Viewport set to 700 × 850 using documented capability; all saved JPEGs are viewport captures. Viewport reset and own tab closed at end.
- AX/DOM exposed off-screen controls and evidence before scrolling. Discoverability judgments below rely on screenshots; target controls were brought into screenshot view before use. Tool selector mismatches for a disclosure and a select were resolved with visible coordinate click / observed ID, not counted as learner problems.

## Action and evidence record

1. Entry named the round-green child of Cross 1 and the original wrinkled-green starter, with a lineage illustration. No uncertainty about which two peas were being used after reading it (`learner-01-cross3-entry.jpg`).
2. Scrolled to the garden. Disabled Plant button and “Next: Enter shape alleles for the selected offspring” were together (`learner-02-prediction-start.jpg`). Clicking that cue scrolled and focused the first field (`learner-03-guided-field.jpg`).
3. Retained Round R/r and Green G/g. Entered offspring Rr/Gg, other parent rr/GG. Learner reasoning: offspring takes information from a round-yellow and wrinkled-green parent; the green starter was provisionally treated as two green copies. This was a hypothesis, not a corrected model. The visible “Prediction ready · back to the garden” cue worked (`learner-04-prediction-complete.jpg`).
4. Used labeled action buttons for planting, growth, pollination, and harvest; did not click seeds, pots, flowers, or pods as direct targets. After ten, used “See their counts” and observed 7 round, 3 wrinkled, all green (`learner-06-ten-counts.jpg`). All-green result initially seemed compatible with the green-dominant idea; shape uncertainty led to collecting the requested larger sample. Scrolled back to Collect 90 more.
5. At 100, a prominent focused “Find next step” cue appeared alongside completion text (`learner-07-hundred-transition.jpg`). It scrolled to “Next: explain the starting peas” (`learner-08-next-step-landing.jpg`); result tables visible there showed 44 round, 56 wrinkled, all 100 green. No repeated harvesting or dead end.
6. Opened seed tray. “All 100 offspring from Cross 3” and individual seed numbers made provenance clear (`learner-09-seed-tray.jpg`). Saved wrinkled-green Seed 4; UI changed to “This pea is saved” and saved count increased 4→5. Closed tray and continued.
7. Debrief explicitly separated “1. Choose what your letters mean” from “2. Give each original pea its allele pairs.” Original-starter labels distinguished these inputs from Cross 3 parents. Evidence and inputs coexisted at this viewport (`learner-10-debrief-entry.jpg`, `learner-11-debrief-pairs.jpg`). No confusion between key meanings and pairs.
8. Submitted initial model RR/gg and rr/GG with green dominant. The earlier yellow-self row was a tension: 25 green offspring did not fit two yellow copies under that key, but this run did not independently resolve the full model before checking. Focused feedback explicitly identified this contradiction (`learner-12-feedback-landing.jpg`).
9. Opened “Walk me through the evidence.” It supplied Yy/yy and RR/rr, with explanations (`learner-13-walkthrough-open.jpg`, `learner-14-walkthrough-end.jpg`). Scrolled up, selected yellow dominant, changed color pairs to Yy and yy, and checked again. Correct starter entry therefore used explicit assistance and must not be scored as independent inference.
10. Completed contribution checks using visible parent copies and the one-copy rule: earlier gg → g only/g only/no; Yy → Y or y for each/yes; different YY → Y only/Y only/no even among 1,000. Used check/next/record controls, then Finish debrief (`learner-15-tracing-entry.jpg` through `learner-18-finish-debrief.jpg`).
11. “Choose your investigation” became enabled and brought the page to “What will you grow next?” (`learner-19-next-investigation.jpg`). Stopped immediately and closed tab.

## Exact friction and limits

- The first and 100-offspring Cross 3 results agreed with the color prediction even though the key was wrong. The actual conceptual conflict emerged in the integrated earlier evidence and its focused feedback. This is a learner reasoning observation, not a rendering bug.
- At the original-starter entry view, evidence and all four fields fit together (`learner-11-debrief-pairs.jpg`). Scrolling to Check, then feedback, put the earlier self-cross row above the viewport (`learner-12-feedback-landing.jpg`). It required returning upward to edit, but did not block this run; feedback repeated the decisive 25/100 result. No claim that a sticky table was necessary.
- Opening the seed tray temporarily moved the Next button below the viewport; the visible Close seed tray control restored it. No lost-next-step episode occurred.
- After viewing the walkthrough, the inputs were above the viewport. The tester scrolled back to revise. There was no direct return-to-model link in the screenshot, but no genuine impasse or manufactured confusion is claimed.
- Immediate first-harvest capture (`learner-05-first-harvest.jpg`) caught the offspring animation before peas appeared; subsequent screenshot showed the peas. This was not treated as missing content.
- Because AX disclosed off-screen contents, this is not a pure screenshot-only discoverability experiment. Screenshots establish the visible placements; claims should remain narrow.

## Closed-page probe (after tab closure, no further page inspection)

**Which peas did Cross 3 use?** A round-green offspring from Cross 1 and the original wrinkled-green starter, not two freshly chosen starter peas.

**Where after enough offspring?** Click Find next step near the collection controls, then Next: explain the starting peas. Saving a favorite is optional.

**Letter meanings or individual pea pairs?** Both, in separate steps. Pick which trait the capital/lowercase letters mean, then give two shape copies and two color copies for each original starter pea. It was not asking for the Cross 3 child’s pairs again.

**Which earlier result challenged the key, and why?** The yellow starter self-cross made 25 green out of 100. With my earlier green-dominant key, a yellow parent had to be gg; it could only pass g, so I could not account for a green seed. The walkthrough helped me use a mixed Yy yellow starter instead. I can repeat the one-copy reasoning here, but this trial does not establish durable or unaided understanding.
