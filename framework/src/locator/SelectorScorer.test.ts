import { describe, expect, it } from "vitest";
import { SelectorScorer } from "./SelectorScorer";

describe("SelectorScorer", () => {
  const scorer = new SelectorScorer();

  it("scores data-testid selectors as low risk", () => {
    const result = scorer.score("[data-testid='login-submit']");

    expect(result.score).toBe(90);
    expect(result.risk).toBe("low");
  });

  it("scores nth-child selectors as high risk", () => {
    const result = scorer.score("button:nth-child(3)");

    expect(result.score).toBe(10);
    expect(result.risk).toBe("high");
  });

  it("scores visible text selectors as medium risk", () => {
    const result = scorer.score("button:has-text('Login')");

    expect(result.score).toBe(70);
    expect(result.risk).toBe("medium");
  });
});
