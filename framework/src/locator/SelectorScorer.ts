export type SelectorRisk = "low" | "medium" | "high";

export interface SelectorScore {
  selector: string;
  score: number;
  risk: SelectorRisk;
  reason: string;
}

export class SelectorScorer {
  score(selector: string): SelectorScore {
    const normalized = selector.toLowerCase();

    if (normalized.includes("nth-child") || normalized.includes("nth-of-type")) {
      return {
        selector,
        score: 10,
        risk: "high",
        reason: "Brittle positional selector"
      };
    }

    if (normalized.startsWith("//") || normalized.startsWith("xpath=")) {
      return {
        selector,
        score: 20,
        risk: "high",
        reason: "XPath selectors are often brittle in UI automation"
      };
    }

    if (normalized.includes("data-testid")) {
      return {
        selector,
        score: 90,
        risk: "low",
        reason: "Stable test id selector"
      };
    }

    if (normalized.includes("[role=")) {
      return {
        selector,
        score: 85,
        risk: "low",
        reason: "Semantic role-based selector"
      };
    }

    if (normalized.includes("[name=")) {
      return {
        selector,
        score: 80,
        risk: "low",
        reason: "Name attribute selector"
      };
    }

    if (normalized.includes("placeholder")) {
      return {
        selector,
        score: 75,
        risk: "medium",
        reason: "Placeholder-based selector"
      };
    }

    if (normalized.includes(":has-text") || normalized.startsWith("text=")) {
      return {
        selector,
        score: 70,
        risk: "medium",
        reason: "Visible text selector"
      };
    }

    if (normalized.includes(".")) {
      return {
        selector,
        score: 50,
        risk: "medium",
        reason: "CSS class selector"
      };
    }

    return {
      selector,
      score: 60,
      risk: "medium",
      reason: "Generic CSS selector"
    };
  }
}
