declare const require: (moduleName: string) => any;

const { readFile, writeFile, mkdir } = require("fs/promises");
const path = require("path");

export class JsonFileRepository<T> {
  constructor(private filePath: string) {}

  async readAll(): Promise<T[]> {
    try {
      const data = await readFile(
        this.filePath,
        "utf-8"
      );

      return JSON.parse(data) as T[];
    } catch (error: any) {
      if (error.code === "ENOENT") {
        return [];
      }

      throw error;
    }
  }

  async writeAll(data: T[]): Promise<void> {
    await mkdir(path.dirname(this.filePath), {
      recursive: true
    });

    await writeFile(
      this.filePath,
      JSON.stringify(data, null, 2),
      "utf-8"
    );
  }
}