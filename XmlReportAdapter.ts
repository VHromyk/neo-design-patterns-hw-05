import { ReportAdapter } from "./ReportAdapter";
import { DirectoryReport } from "./DirectoryReport";

export class XmlReportAdapter implements ReportAdapter {
  export(report: DirectoryReport): string {
    const extensionsXml = Object.entries(report.extensions)
      .map(
        ([ext, count]) =>
          `    <extension name="${this.escapeXml(ext)}" count="${count}" />`,
      )
      .join("\n");

    return [
      '<?xml version="1.0" encoding="UTF-8"?>',
      "<directoryReport>",
      `  <files>${report.files}</files>`,
      `  <directories>${report.directories}</directories>`,
      `  <totalSize>${report.totalSize}</totalSize>`,
      "  <extensions>",
      extensionsXml,
      "  </extensions>",
      "</directoryReport>",
    ].join("\n");
  }

  private escapeXml(value: string): string {
    return value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }
}
