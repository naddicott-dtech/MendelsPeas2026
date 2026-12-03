import { describe, it, expect } from "vitest";
import { h } from "preact";
import { Garden } from "../src/Garden";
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
    for (const phase of [
      "choose",
      "planted",
      "grown",
      "fertilized",
      "harvested",
    ] as Phase[]) {
      it(
        (linked ? "honors" : "core") +
          " " +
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
          for (const contribution of contributions) {
            expect(text(contribution)).toBe(""); // Question marks are fixed geometry, with no letters beneath.
            expect(elements(contribution).some((n) => n.type === "text")).toBe(
              false,
            );
          }
        },
      );
    }
});
