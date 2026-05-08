export type HealingActionType =
  | "click"
  | "fill"
  | "expectVisible"
  | "expectHidden"
  | "expectText";

export interface HealingActionMetadata {
  locatorKey: string;
  actionType: HealingActionType;
  value?: string;
  expectedText?: string | RegExp;
}
