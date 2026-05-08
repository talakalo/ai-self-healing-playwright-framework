import fs from "node:fs";
import path from "node:path";
import type { HealingEvent } from "./HealingEvent";

export class JsonReportWriter {
  constructor(
    private readonly reportPath = path.resolve(
      process.cwd(),
      "reports/healing/healing-events.json"
    )
  ) {}

  writeEvent(event: HealingEvent): void {
    const events = this.readEvents();

    events.push(event);

    fs.mkdirSync(path.dirname(this.reportPath), { recursive: true });
    fs.writeFileSync(this.reportPath, `${JSON.stringify(events, null, 2)}\n`);
  }

  readEvents(): HealingEvent[] {
    if (!fs.existsSync(this.reportPath)) {
      return [];
    }

    const content = fs.readFileSync(this.reportPath, "utf-8").trim();

    if (!content) {
      return [];
    }

    return JSON.parse(content) as HealingEvent[];
  }
}
