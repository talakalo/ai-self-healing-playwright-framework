import type { HealingMode } from "./HealingTypes";

const allowedModes: HealingMode[] = ["off", "suggest", "retry", "approve", "auto-pr"];

export class HealingPolicy {
  getMode(): HealingMode {
    const mode = process.env.HEALING_MODE || "off";

    if (allowedModes.includes(mode as HealingMode)) {
      return mode as HealingMode;
    }

    return "off";
  }

  canRetry(): boolean {
    return this.getMode() === "retry";
  }

  canSuggest(): boolean {
    return this.getMode() === "suggest" || this.getMode() === "approve" || this.getMode() === "auto-pr";
  }

  isOff(): boolean {
    return this.getMode() === "off";
  }
}
