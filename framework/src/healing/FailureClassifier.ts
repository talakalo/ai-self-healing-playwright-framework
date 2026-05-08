export type FailureType =
  | "LOCATOR_TIMEOUT"
  | "STRICT_MODE_VIOLATION"
  | "ELEMENT_NOT_FOUND"
  | "ELEMENT_NOT_VISIBLE"
  | "ASSERTION_FAILURE"
  | "API_OR_SERVER_FAILURE"
  | "PERMISSION_FAILURE"
  | "BUSINESS_LOGIC_FAILURE"
  | "UNKNOWN";

export interface FailureClassification {
  type: FailureType;
  healable: boolean;
  reason: string;
  confidence: number;
  rawMessage: string;
}

export class FailureClassifier {
  classify(error: unknown): FailureClassification {
    const rawMessage = this.toMessage(error);
    const message = rawMessage.toLowerCase();

    if (this.isPermissionFailure(message)) {
      return this.blocked(
        "PERMISSION_FAILURE",
        "Permission or authorization failures must not be healed",
        rawMessage
      );
    }

    if (this.isApiOrServerFailure(message)) {
      return this.blocked(
        "API_OR_SERVER_FAILURE",
        "Server/API failures must not be healed by selector recovery",
        rawMessage
      );
    }

    if (this.isBusinessLogicFailure(message)) {
      return this.blocked(
        "BUSINESS_LOGIC_FAILURE",
        "Business logic failures must not be healed",
        rawMessage
      );
    }

    if (this.isAssertionFailure(message)) {
      return this.blocked(
        "ASSERTION_FAILURE",
        "Assertion failures should not be healed automatically",
        rawMessage
      );
    }

    if (message.includes("strict mode violation")) {
      return this.healable(
        "STRICT_MODE_VIOLATION",
        "Selector matched multiple elements and may need a more precise selector",
        rawMessage,
        0.9
      );
    }

    if (
      message.includes("timeout") &&
      (message.includes("locator") || message.includes("selector"))
    ) {
      return this.healable(
        "LOCATOR_TIMEOUT",
        "Locator timeout detected",
        rawMessage,
        0.92
      );
    }

    if (
      message.includes("element not found") ||
      message.includes("no element") ||
      message.includes("waiting for selector")
    ) {
      return this.healable(
        "ELEMENT_NOT_FOUND",
        "Element was not found by the current selector",
        rawMessage,
        0.88
      );
    }

    if (
      message.includes("element is not visible") ||
      message.includes("not visible")
    ) {
      return this.healable(
        "ELEMENT_NOT_VISIBLE",
        "Element exists but is not visible",
        rawMessage,
        0.75
      );
    }

    return this.blocked(
      "UNKNOWN",
      "Unknown failure type is blocked by default",
      rawMessage
    );
  }

  private isAssertionFailure(message: string): boolean {
    return (
      message.includes("tohavetext") ||
      message.includes("to have text") ||
      message.includes("to contain text") ||
      message.includes("expected string") ||
      message.includes("received string") ||
      message.includes("assertion")
    );
  }

  private isApiOrServerFailure(message: string): boolean {
    const hasStandaloneHttp5xxStatus = /\b5\d{2}\b/.test(message);

    return (
      hasStandaloneHttp5xxStatus ||
      message.includes("internal server error") ||
      message.includes("api failed") ||
      message.includes("network error") ||
      message.includes("failed to fetch")
    );
  }

  private isPermissionFailure(message: string): boolean {
    return (
      /\b401\b/.test(message) ||
      /\b403\b/.test(message) ||
      message.includes("unauthorized") ||
      message.includes("forbidden") ||
      message.includes("permission denied")
    );
  }

  private isBusinessLogicFailure(message: string): boolean {
    return (
      message.includes("wrong price") ||
      message.includes("payment failed") ||
      message.includes("order total mismatch") ||
      message.includes("business rule")
    );
  }

  private healable(
    type: FailureType,
    reason: string,
    rawMessage: string,
    confidence: number
  ): FailureClassification {
    return {
      type,
      healable: true,
      reason,
      confidence,
      rawMessage
    };
  }

  private blocked(
    type: FailureType,
    reason: string,
    rawMessage: string
  ): FailureClassification {
    return {
      type,
      healable: false,
      reason,
      confidence: 0,
      rawMessage
    };
  }

  private toMessage(error: unknown): string {
    if (error instanceof Error) {
      return error.message;
    }

    return String(error);
  }
}
