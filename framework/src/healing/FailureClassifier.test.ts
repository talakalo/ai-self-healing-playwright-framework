import { describe, expect, it } from "vitest";
import { FailureClassifier } from "./FailureClassifier";

describe("FailureClassifier", () => {
  const classifier = new FailureClassifier();

  it("classifies locator timeout as healable", () => {
    const result = classifier.classify(
      new Error("Timeout 5000ms exceeded while waiting for locator('[data-testid=login-submit]')")
    );

    expect(result.type).toBe("LOCATOR_TIMEOUT");
    expect(result.healable).toBe(true);
    expect(result.confidence).toBeGreaterThan(0.8);
  });

  it("classifies strict mode violation as healable", () => {
    const result = classifier.classify(
      new Error("strict mode violation: locator('button') resolved to 2 elements")
    );

    expect(result.type).toBe("STRICT_MODE_VIOLATION");
    expect(result.healable).toBe(true);
  });

  it("classifies element not found as healable", () => {
    const result = classifier.classify(
      new Error("element not found for selector [data-testid='login-submit']")
    );

    expect(result.type).toBe("ELEMENT_NOT_FOUND");
    expect(result.healable).toBe(true);
  });

  it("blocks text assertion failures", () => {
    const result = classifier.classify(
      new Error("expect(locator).toHaveText failed. Expected string: Dashboard. Received string: Error")
    );

    expect(result.type).toBe("ASSERTION_FAILURE");
    expect(result.healable).toBe(false);
  });

  it("blocks API/server failures", () => {
    const result = classifier.classify(
      new Error("500 Internal Server Error returned from /api/login")
    );

    expect(result.type).toBe("API_OR_SERVER_FAILURE");
    expect(result.healable).toBe(false);
  });

  it("blocks permission failures", () => {
    const result = classifier.classify(
      new Error("403 Forbidden: user does not have permission")
    );

    expect(result.type).toBe("PERMISSION_FAILURE");
    expect(result.healable).toBe(false);
  });

  it("blocks unknown failures by default", () => {
    const result = classifier.classify(
      new Error("Unexpected application state")
    );

    expect(result.type).toBe("UNKNOWN");
    expect(result.healable).toBe(false);
  });
});
