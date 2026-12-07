# Shared attention cues and exploratory collection limit — 2026-12-07

Teacher observation: a tester knowingly collected6,000 peas in Your investigation while trying to reach an exact50/50 split. The previous300 limit intentionally applied only to guided starter/Cross1–3 experiments.

## Changes
- Shared eight-second attention hook now serves Cross2/3 allele fields, their existing Next link beside Plant, and the starter-model debrief. Fields highlight only for existing blockers: Cross2/3 retain visible-key consistency checks; debrief continues to permit biologically incorrect but syntactically valid models. No hidden genotype comparison, automatic correction, added gate, or change to recorded guesses.
- Input/key edits reset the cue; correcting the issue clears it. Two gentle pulses then static amber emphasis; reduced motion has static emphasis only. Screen-reader status explains the pending update. Empty untouched fields are not timed errors.
- Guided samples remain capped at300. Custom/free/honors/optional RF samples now stop at10,000 per experiment through the shared harvest action, regular buttons, and direct plant target. Partial final batches show the actual remaining count. Existing larger samples are preserved, not truncated. More crosses/generations remain available.
- Custom exploration after1,000 peas introduces an optional sampling reminder: a larger sample tends closer in percentage but need not reach an exact50/50 split. At the cap, collection explains the limit and invites using the results/saving seeds/starting another experiment. No forced ratio or extra writing.
- Optional RF cap handles no-op harvests without replacing its separately stored experiment with undefined or clearing its calculation check.

## Verification
192 tests passed, including new coverage for the10,000 boundary, preserving the first6,000 and older over-limit records, starting another experiment, direct-click/replay stopping, and optional RF check preservation. Production TypeScript/Vite build passed. DEV-only near-limit fixture is excluded from production.

Browser QA at700×850: retained GG after switching Cross3 key to Y/y; both field and Next link gained needs-attention after the delay. Next focused the exact color field. Correcting GG to yy removed highlights and enabled Plant. Reduced-motion computed animation:none with amber background. Screenshot: prediction-attention.jpg.

Synthetic custom experiment at9,995: buttons/direct target offered5, last batch reached10,000, both collection paths disabled and explanatory cap visible. Screenshot: collection-limit.jpg.

Initial localhost test origin had a storage-full warning amid many saved trial namespaces. An isolated local origin saved the10,000 sample and successfully resumed it after reload. Serialized synthetic session was1,946,292 characters (about3.71MiB UTF-16); the6,000 version was1,222,290 characters. The per-experiment cap does not guarantee unlimited total browser storage across many experiments; existing save-status reporting remains. No teacher/student browser data was cleared or read. Temporary test tabs closed, viewport reset, isolated dev server stopped.
