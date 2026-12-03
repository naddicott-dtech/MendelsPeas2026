import { h } from "preact";
import { describe, it, expect } from "vitest";
import { ContributionSquare } from "../src/AlleleModel";
import { emptyPrediction } from "../src/state";
type Node = { type: unknown; props: Record<string, any> };
function nodes(v: any): Node[] {
  if (v == null || typeof v !== "object") return [];
  if (Array.isArray(v)) return v.flatMap(nodes);
  if (typeof v.type === "function") return nodes(v.type(v.props));
  return [v, ...nodes(v.props?.children)];
}
function text(v: any): string {
  if (v == null || typeof v === "boolean") return "";
  if (typeof v === "string" || typeof v === "number") return String(v);
  if (Array.isArray(v)) return v.map(text).join("");
  if (typeof v.type === "function") return text(v.type(v.props));
  return text(v.props?.children);
}
describe("prediction square progression", () => {
  const p = {
    ...emptyPrediction(),
    shapeDominant: "round",
    colorDominant: "green",
    leftShape: "Rr",
    rightShape: "rr",
    leftColor: "gg",
    rightColor: "GG",
  };
  it("shows the student contributions before planting with all four inside cells blank", () => {
    const square = nodes(
      h(ContributionSquare, { prediction: p, trait: "shape" }),
    );
    const cells = square.filter((n) => n.type === "td");
    expect(cells).toHaveLength(4);
    expect(cells.every((n) => text(n) === "")).toBe(true);
    const headers = square.filter((n) => n.type === "th").map(text);
    expect(headers).toEqual(["One from each", "R", "r", "r", "r"]);
  });
  it("does not duplicate a single typed allele to invent the missing copy", () => {
    const square = nodes(
      h(ContributionSquare, {
        prediction: { ...p, leftShape: "R" },
        trait: "shape",
      }),
    );
    expect(
      square
        .filter((n) => n.type === "th")
        .map(text)
        .slice(1, 3),
    ).toEqual(["R", "?"]);
  });
  it("after commitment, demonstrates the typed hypothesis rather than the real genetics", () => {
    const shape = nodes(
      h(ContributionSquare, { prediction: p, trait: "shape", animate: true }),
    );
    expect(shape.filter((n) => n.type === "td").map(text)).toEqual([
      "Rr",
      "rr",
      "Rr",
      "rr",
    ]);
    const color = nodes(
      h(ContributionSquare, { prediction: p, trait: "color", animate: true }),
    );
    expect(color.filter((n) => n.type === "td").map(text)).toEqual([
      "gG",
      "gG",
      "gG",
      "gG",
    ]);
  });
});
