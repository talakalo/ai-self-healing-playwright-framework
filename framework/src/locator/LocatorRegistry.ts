import fs from "node:fs";
import path from "node:path";
import type { LocatorDefinition, LocatorRegistryMap } from "./types";

export class LocatorRegistry {
  private readonly locators: LocatorRegistryMap;

  constructor(
    registryPath = path.resolve(
      process.cwd(),
      "framework/src/locator/locator-registry.json"
    )
  ) {
    if (!fs.existsSync(registryPath)) {
      throw new Error(`[LocatorRegistry] Registry file not found: ${registryPath}`);
    }

    const fileContent = fs.readFileSync(registryPath, "utf-8");
    this.locators = JSON.parse(fileContent) as LocatorRegistryMap;
    this.validateRegistry();
  }

  get(locatorKey: string): LocatorDefinition {
    const definition = this.locators[locatorKey];

    if (!definition) {
      throw new Error(`[LocatorRegistry] Locator key was not found: ${locatorKey}`);
    }

    return definition;
  }

  getPrimarySelector(locatorKey: string): string {
    return this.get(locatorKey).primary;
  }

  getFallbackSelectors(locatorKey: string): string[] {
    return this.get(locatorKey).fallbacks;
  }

  has(locatorKey: string): boolean {
    return Boolean(this.locators[locatorKey]);
  }

  keys(): string[] {
    return Object.keys(this.locators);
  }

  private validateRegistry(): void {
    for (const [key, definition] of Object.entries(this.locators)) {
      if (!definition.page) {
        throw new Error(`[LocatorRegistry] Missing page for key: ${key}`);
      }

      if (!definition.intent) {
        throw new Error(`[LocatorRegistry] Missing intent for key: ${key}`);
      }

      if (!definition.primary) {
        throw new Error(`[LocatorRegistry] Missing primary selector for key: ${key}`);
      }

      if (!Array.isArray(definition.fallbacks)) {
        throw new Error(`[LocatorRegistry] Fallbacks must be an array for key: ${key}`);
      }
    }
  }
}

export const locatorRegistry = new LocatorRegistry();
