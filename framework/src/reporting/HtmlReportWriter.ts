import fs from "node:fs";
import path from "node:path";
import { JsonReportWriter } from "./JsonReportWriter";
import type { HealingEvent } from "./HealingEvent";

interface HealingSummary {
  total: number;
  healed: number;
  suggested: number;
  blocked: number;
  failed: number;
  successRate: number;
}

class HtmlReportWriter {
  private readonly jsonReportWriter = new JsonReportWriter();

  constructor(
    private readonly outputPath = path.resolve(
      process.cwd(),
      "reports/html/healing-dashboard.html"
    )
  ) {}

  generate(): void {
    const events = this.jsonReportWriter.readEvents();
    const summary = this.createSummary(events);
    const html = this.renderHtml(events, summary);

    fs.mkdirSync(path.dirname(this.outputPath), { recursive: true });
    fs.writeFileSync(this.outputPath, html);

    console.log(`Healing dashboard generated: ${this.outputPath}`);
  }

  private createSummary(events: HealingEvent[]): HealingSummary {
    const healed = events.filter((event) => event.status === "healed").length;
    const suggested = events.filter((event) => event.status === "suggested").length;
    const blocked = events.filter((event) => event.status === "blocked").length;
    const failed = events.filter((event) => event.status === "failed").length;
    const total = events.length;
    const successRate = total === 0 ? 0 : Math.round((healed / total) * 100);

    return {
      total,
      healed,
      suggested,
      blocked,
      failed,
      successRate
    };
  }

  private renderHtml(events: HealingEvent[], summary: HealingSummary): string {
    const rows = events
      .map((event) => this.renderEventRow(event))
      .join("\n");

    return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Self-Healing QA Dashboard</title>
  <style>
    :root {
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      color: #111827;
      background: #f3f4f6;
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      padding: 32px;
    }

    .shell {
      max-width: 1280px;
      margin: 0 auto;
    }

    .hero {
      background: #ffffff;
      border: 1px solid #e5e7eb;
      border-radius: 24px;
      box-shadow: 0 20px 70px rgba(15, 23, 42, 0.10);
      padding: 32px;
      margin-bottom: 24px;
    }

    .eyebrow {
      margin: 0 0 10px;
      color: #2563eb;
      font-size: 13px;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    h1 {
      margin: 0;
      font-size: 34px;
      line-height: 1.15;
    }

    .description {
      max-width: 820px;
      margin: 14px 0 0;
      color: #4b5563;
      line-height: 1.65;
    }

    .summary-grid {
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }

    .metric {
      background: #ffffff;
      border: 1px solid #e5e7eb;
      border-radius: 20px;
      padding: 20px;
      box-shadow: 0 12px 40px rgba(15, 23, 42, 0.08);
    }

    .metric span {
      display: block;
      color: #6b7280;
      font-size: 13px;
      font-weight: 700;
    }

    .metric strong {
      display: block;
      margin-top: 8px;
      font-size: 30px;
    }

    .table-card {
      overflow: hidden;
      background: #ffffff;
      border: 1px solid #e5e7eb;
      border-radius: 24px;
      box-shadow: 0 20px 70px rgba(15, 23, 42, 0.10);
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    th {
      background: #f9fafb;
      color: #374151;
      text-align: left;
      font-size: 13px;
      padding: 14px;
      border-bottom: 1px solid #e5e7eb;
      white-space: nowrap;
    }

    td {
      padding: 14px;
      border-bottom: 1px solid #f3f4f6;
      vertical-align: top;
      font-size: 14px;
    }

    code {
      display: inline-block;
      max-width: 280px;
      overflow-wrap: anywhere;
      background: #f3f4f6;
      border: 1px solid #e5e7eb;
      border-radius: 10px;
      padding: 6px 8px;
      font-size: 12px;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      border-radius: 999px;
      padding: 6px 10px;
      font-size: 12px;
      font-weight: 800;
      text-transform: uppercase;
      background: #eef2ff;
      color: #3730a3;
    }

    .empty {
      padding: 32px;
      color: #6b7280;
    }

    @media (max-width: 1100px) {
      .summary-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      body {
        padding: 18px;
      }

      .table-card {
        overflow-x: auto;
      }
    }
  </style>
</head>
<body>
  <main class="shell">
    <section class="hero">
      <p class="eyebrow">AI Self-Healing QA Framework</p>
      <h1>Healing Dashboard</h1>
      <p class="description">
        This dashboard summarizes locator recovery attempts. The framework only retries when a failure is classified as healable and a fallback selector passes validation.
      </p>
    </section>

    <section class="summary-grid" aria-label="Healing summary">
      ${this.renderMetric("Total", summary.total)}
      ${this.renderMetric("Healed", summary.healed)}
      ${this.renderMetric("Suggested", summary.suggested)}
      ${this.renderMetric("Blocked", summary.blocked)}
      ${this.renderMetric("Failed", summary.failed)}
      ${this.renderMetric("Success Rate", `${summary.successRate}%`)}
    </section>

    <section class="table-card">
      ${
        events.length === 0
          ? `<div class="empty">No healing events found. Run the healing demo first.</div>`
          : `<table>
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Locator Key</th>
                  <th>Action</th>
                  <th>Old Selector</th>
                  <th>New Selector</th>
                  <th>Failure Type</th>
                  <th>Confidence</th>
                  <th>Mode</th>
                  <th>Reason</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                ${rows}
              </tbody>
            </table>`
      }
    </section>
  </main>
</body>
</html>`;
  }

  private renderMetric(label: string, value: string | number): string {
    return `
      <article class="metric">
        <span>${this.escapeHtml(label)}</span>
        <strong>${this.escapeHtml(String(value))}</strong>
      </article>
    `;
  }

  private renderEventRow(event: HealingEvent): string {
    return `
      <tr>
        <td><span class="badge">${this.escapeHtml(event.status)}</span></td>
        <td>${this.escapeHtml(event.locatorKey)}</td>
        <td>${this.escapeHtml(event.actionType)}</td>
        <td><code>${this.escapeHtml(event.oldSelector)}</code></td>
        <td>${event.newSelector ? `<code>${this.escapeHtml(event.newSelector)}</code>` : "-"}</td>
        <td>${this.escapeHtml(event.failureType)}</td>
        <td>${Math.round(event.confidence * 100)}%</td>
        <td>${this.escapeHtml(event.mode)}</td>
        <td>${this.escapeHtml(event.reason)}</td>
        <td>${this.escapeHtml(event.createdAt)}</td>
      </tr>
    `;
  }

  private escapeHtml(value: string): string {
    return value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }
}

new HtmlReportWriter().generate();
