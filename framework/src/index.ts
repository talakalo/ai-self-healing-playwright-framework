export { HealingActions } from "./actions/HealingActions";
export { LocatorRegistry, locatorRegistry } from "./locator/LocatorRegistry";
export { FailureClassifier } from "./healing/FailureClassifier";
export { HealingEngine } from "./healing/HealingEngine";
export { HealingPolicy } from "./healing/HealingPolicy";
export { SelectorScorer } from "./locator/SelectorScorer";
export { SelectorValidator } from "./locator/SelectorValidator";

export type { HealingActionMetadata, HealingActionType } from "./actions/ActionTypes";
export type {
  FailureClassification,
  FailureType
} from "./healing/FailureClassifier";
export type {
  HealingContext,
  HealingMode,
  HealingResult,
  HealingStatus
} from "./healing/HealingTypes";
export type {
  LocatorActionType,
  LocatorDefinition,
  LocatorRegistryMap
} from "./locator/types";
export type {
  SelectorRisk,
  SelectorScore
} from "./locator/SelectorScorer";
export type {
  SelectorValidationRequest,
  SelectorValidationResult
} from "./locator/SelectorValidator";
