import * as fs from "fs";
import * as path from "path";
import { DirectoryReport } from "./DirectoryReport";

export class DirectoryAnalyzer {
  analyze(dirPath: string): DirectoryReport {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });

    let files = 0;
    let directories = 0;
    let totalSize = 0;
    const extensions: Record<string, number> = {};

    for (const entry of entries) {
      const fullPath = path.join(dirPath, entry.name);

      if (entry.isDirectory()) {
        directories++;

        const subReport = this.analyze(fullPath);
        files += subReport.files;
        directories += subReport.directories;
        totalSize += subReport.totalSize;

        for (const [ext, count] of Object.entries(subReport.extensions)) {
          extensions[ext] = (extensions[ext] ?? 0) + count;
        }
      } else {
        files++;

        const stat = fs.statSync(fullPath);
        totalSize += stat.size;

        const ext = path.extname(entry.name).toLowerCase() || "(no ext)";
        extensions[ext] = (extensions[ext] ?? 0) + 1;
      }
    }

    return { files, directories, totalSize, extensions };
  }
}
