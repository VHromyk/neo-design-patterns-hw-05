import { ReportAdapter } from "./ReportAdapter";
import { DirectoryReport } from "./DirectoryReport";

export class CsvReportAdapter implements ReportAdapter {
  export(report: DirectoryReport): string {
    const lines: string[] = [];

    lines.push("metric,value");
    lines.push(`files,${report.files}`);
    lines.push(`directories,${report.directories}`);
    lines.push(`totalSize,${report.totalSize}`);

    lines.push("");

    lines.push("extension,count");
    for (const [ext, count] of Object.entries(report.extensions)) {
      lines.push(`${this.escapeCsv(ext)},${count}`);
    }

    return lines.join("\n");
  }

  private escapeCsv(value: string): string {
    if (/[",\n]/.test(value)) {
      return `"${value.replace(/"/g, '""')}"`;
    }
    return value;
  }
}
