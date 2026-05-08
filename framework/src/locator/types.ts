export type LocatorActionType =
  | "click"
  | "fill"
  | "expectVisible"
  | "expectText"
  | "expectHidden";

export interface LocatorDefinition {
  page: string;
  intent: string;
  primary: string;
  fallbacks: string[];
  expectedRole?: string;
  actionType?: LocatorActionType;
  critical?: boolean;
}

export type LocatorRegistryMap = Record<string, LocatorDefinition>;
