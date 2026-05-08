import type { HealingMode, HealingStatus } from "../healing/HealingTypes";
import type { FailureType } from "../healing/FailureClassifier";

export interface HealingEvent {
  id: string;
  createdAt: string;
  locatorKey: string;
  actionType: string;
  oldSelector: string;
  newSelector?: string;
  failureType: FailureType;
  status: HealingStatus;
  confidence: number;
  mode: HealingMode;
  reason: string;
}
