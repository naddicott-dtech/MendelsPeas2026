# Synthetic learner walkthrough: introducing the Punnett square

Date: 2026-12-02. Requested by Neal during live review. This is a qualitative interface study using language-model agents, not human-subject A/B evidence or a validated model of working memory.

## Questions

- Can a learner recover from a one-copy entry without being given the missing allele?
- Can they distinguish a contradiction with their own key from an untested but coherent hypothesis?
- What do the parental contributions and four offspring boxes appear to represent?
- Is a square useful before commitment, or does introducing it after a familiar two-copy representation reduce confusion?
- Does an apparently matching 50:50 ratio encourage unwarranted confidence in a dominance hypothesis?

## Conditions

Only the initial representation changes. Inputs, checking, instructional wording outside that representation, post-plant animation, and sampling rules are shared.

- `modelIntro=square` (current default): empty Punnett frame with typed parental contributions around its edges before planting.
- `modelIntro=copies`: two parental copy circles before planting. The square is introduced after planting.
- Both: after planting, animate the learner's proposed contributions into four boxes, retain the finished square beside the garden, and distinguish predicted possibilities from actual offspring.

Trials use separate browser storage namespaces. Paired profiles use identical seeded data: novice pair seed317, rote pair seed913. The `studySeed` parameter is honored only with a named `trial`; normal sessions remain randomly seeded. This controls samples without forcing exact ratios.

## Facilitator baseline

Root prepared the starter tests and Cross1 through ordinary visible UI actions for every trial. These are facilitator fixtures, not learner work. Each starts at Cross2 with no allele hypotheses entered. The regular route remains selected.

Matched baseline checks:

- Novice pair Cross1:53 round yellow,47 round green,0 wrinkled; first10:6 yellow,4 green.
- Rote pair Cross1:57 round yellow,43 round green,0 wrinkled; first10:6 yellow,4 green.

## Profiles

1. **No Punnett-square understanding.** Vaguely remembers that Pigeonetics passed letters on. Tentative idea: one visible trait needs one letter. Scripted initial entry uses R and G once in each parent's fields under R=round/G=green. These seeded misconceptions are task inputs, not spontaneous findings.
2. **Rote procedure, weak interpretation.** Remembers putting two letters on the outside and combining them but may treat four boxes as four literal children or a guaranteed quota. Starts with a coherent green-dominant model that predicts50:50 in Cross2, and tentatively treats a matching ratio as proof. It must encounter evidence to revise this belief; do not manufacture insight from outside expertise.

A fresh agent runs each condition/profile, with no other-condition report or implementation access. Same model and effort setting across all four.

## Memory heuristic

At three checkpoints, maintain a concise external ledger of at most three active task chunks: current goal, relevant parent identity, and active model/key. Record when another necessary item forces a visible lookup, backtrack, or unresolved assumption. This is a structured design heuristic; it is NOT a calibrated human memory capacity or evidence that the agent has actually forgotten its prior knowledge. Do not demand confusion merely because a count is exceeded.

## Evidence to collect

- Initial expected action and actual action, with relevant UI wording.
- Where an explanation was missing, overlooked, or contradicted an expectation.
- Recovery through the interface, versus unsupported outside inference.
- Whether the animation was noticed, what source tokens/boxes appeared to mean, and whether it remained available.
- Whether actual offspring were distinguished from hypothetical combinations.
- Lookups/backtracking and information that had to be remembered across screens.
- Completion/blocker evidence and speculative improvements, clearly separated.

Use only visible UI, accessible names, and supplied test IDs. No source, localStorage, internal state, network, or answer-key inspection. Start from the assigned fixture and complete Cross2, then inspect Cross3 as a short transfer opportunity. No requirement to complete the whole lesson. Do not treat a fluent agent explanation as evidence of learning.

Post-task probes are identical: What does one outside letter represent? What does one box represent? Are four boxes four guaranteed offspring? What would still need checking before concluding the model is right? Identify which answers were directly supported by UI text/animation and which required inference.

## Interpretation limits

Four runs cannot establish an effect size, completion rate, timing, or a winning design. The LLM cannot truly erase genetics knowledge and may be unusually compliant or good at reading. Findings should nominate revisions and questions for real novice testing. Keep observations, scripted errors, synthetic interpretations, and teacher decisions distinct.

## Research context, not validation of this study

A teacher-interview study of LLM-simulated students reported issues including unusually sustained attention, complex language, and inconsistent behavior ([Martynova et al., BEA 2025](https://aclanthology.org/2025.bea-1.8/)). Another study reported difficulty maintaining a simulated student's knowledge level across instruction, and investigated expert-style educational judgments instead ([He-Yueya et al., EDM 2024](https://educationaldatamining.org/edm2024/proceedings/2024.EDM-long-papers.6/index.html)). These concern other models/tasks; they do not measure this prototype or establish that its agents simulate learners accurately.

Design implication: use these runs to expose actionable interface demands and competing interpretations; distinguish scripted misconceptions from observed interaction. Do not infer learning gains from fluent post-task answers or label the three-chunk ledger a validated cognitive model.
