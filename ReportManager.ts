import { ReportAdapter } from "./ReportAdapter";
import { JsonReportAdapter } from "./JsonReportAdapter";
import { CsvReportAdapter } from "./CsvReportAdapter";
import { XmlReportAdapter } from "./XmlReportAdapter";
import { AnalyzerFacade } from "./AnalyzerFacade";
import * as fs from "fs";
import * as path from "path";

export class ReportManager {
  private static readonly REPORTS_DIR = "reports";

  private adapter: ReportAdapter;
  private fileExtension: string;
  private facade: AnalyzerFacade;

  constructor(format: string = "json") {
    [this.adapter, this.fileExtension] = this.getAdapter(format);
    this.facade = new AnalyzerFacade(this.adapter);
    this.initReportsDirectory();
  }

  generateReport(dirPath: string): void {
    try {
      const content = this.facade.generateReport(dirPath);
      const filePath = this.buildFilePath();

      fs.writeFileSync(filePath, content, "utf-8");
      console.log(`Звіт збережено: ${filePath}`);
    } catch (error) {
      console.error(`Помилка при генерації звіту: ${(error as Error).message}`);
    }
  }

  private getAdapter(format: string): [ReportAdapter, string] {
    switch (format.toLowerCase()) {
      case "json":
        return [new JsonReportAdapter(), "json"];
      case "csv":
        return [new CsvReportAdapter(), "csv"];
      case "xml":
        return [new XmlReportAdapter(), "xml"];
      default:
        throw new Error(
          `Невідомий формат: "${format}". Доступні: json, csv, xml`,
        );
    }
  }

  private initReportsDirectory(): void {
    if (!fs.existsSync(ReportManager.REPORTS_DIR)) {
      fs.mkdirSync(ReportManager.REPORTS_DIR, { recursive: true });
    }
  }

  private buildFilePath(): string {
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const fileName = `report-${timestamp}.${this.fileExtension}`;
    return path.join(ReportManager.REPORTS_DIR, fileName);
  }
}
