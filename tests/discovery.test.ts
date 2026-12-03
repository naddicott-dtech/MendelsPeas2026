import { describe, it, expect } from "vitest";
import { h } from "preact";
import { Garden } from "../src/Garden";
import { TextAnswer } from "../src/Widgets";
import { makeCoreStarters, makeHonorsFounders } from "../src/genetics";
import { makeExperiment, type Phase } from "../src/state";
// Expand pure scene components into their rendered element tree. Never inspect
// component input props for secrecy: the browser receives rendered DOM, not these.
type RenderNode = { type: unknown; props: Record<string, any> };
function elements(value: any): RenderNode[] {
  if (
    value == null ||
    typeof value === "boolean" ||
    typeof value === "string" ||
    typeof value === "number"
  )
    return [];
  if (Array.isArray(value)) return value.flatMap(elements);
  if (typeof value.type === "function")
    return elements(value.type(value.props));
  return [value, ...elements(value.props?.children)];
}
function text(value: any): string {
  if (value == null || typeof value === "boolean") return "";
  if (typeof value === "string" || typeof value === "number")
    return String(value);
  if (Array.isArray(value)) return value.map(text).join("");
  if (typeof value.type === "function") return text(value.type(value.props));
  return text(value.props?.children);
}
describe("discovery scene does not reveal genes through an animation layer", () => {
  for (const linked of [false, true])
    for (const self of [false, true])
      for (const phase of [
        "choose",
        "planted",
        "grown",
        "fertilized",
        "harvested",
      ] as Phase[]) {
        it(
          (linked ? "honors" : "core") +
            (self ? " self " : " cross ") +
            phase +
            " renders no genotype text or concealing mask",
          () => {
            const e = {
              ...makeExperiment(
                "test",
                "Test cross",
                linked ? makeHonorsFounders() : makeCoreStarters(),
                linked,
              ),
              phase,
            };
            if (self) e.parents = [e.parents[0], e.parents[0]];
            const tree = h(Garden, { experiment: e });
            const nodes = elements(tree),
              visibleText = text(tree);
            expect(visibleText).not.toMatch(
              /\b(?:RRYy|rryy|RRYYTT|rryytt|RrYyTt)\b/,
            );
            expect(
              nodes.some((n) => n.type === "mask" || n.type === "clipPath"),
            ).toBe(false);
            const contributions = nodes.filter(
              (n) =>
                typeof n.props.class === "string" &&
                n.props.class.startsWith("contribution "),
            );
            expect(contributions).toHaveLength(phase === "fertilized" ? 2 : 0);
            const parents = nodes.filter((n) => "data-parent-copies" in n.props);
            expect(parents).toHaveLength(phase === "fertilized" ? (self ? 1 : 2) : 0);
            for (const parent of parents) {
              expect(elements(parent).filter((n) => "data-hidden-copy" in n.props)).toHaveLength(2);
            }
            for (const contribution of contributions) {
              // One transmitted allele of the displayed gene, never a whole parent pair.
              expect(elements(contribution).filter((n) => "data-hidden-copy" in n.props)).toHaveLength(1);
              expect(text(contribution)).toBe(""); // Question marks are fixed geometry, with no letters beneath.
              expect(elements(contribution).some((n) => n.type === "text")).toBe(
                false,
              );
            }
          },
        );
      }
});


it("attaches placeholder feedback to its text field and removes it when resolved", () => {
  const render = (error?: string) => h(TextAnswer, { id: "review-reason", label: "Explain", value: "idk", onChange: () => {}, error });
  const nodes = elements(render("Name one result or a specific uncertainty."));
  const field = nodes.find(n => n.type === "textarea")!;
  expect(field.props["aria-invalid"]).toBe("true");
  expect(field.props["aria-describedby"]).toBe("review-reason-feedback");
  expect(nodes.find(n => n.props.id === "review-reason-feedback")?.props.role).toBe("status");
  expect(text(render("Name one result or a specific uncertainty."))).toContain("Name one result");
  const resolved = elements(render());
  expect(resolved.find(n => n.type === "textarea")?.props["aria-invalid"]).toBeUndefined();
  expect(resolved.some(n => n.props.id === "review-reason-feedback")).toBe(false);
});
