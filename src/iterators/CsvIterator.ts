import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class CsvIterator implements Iterable<UserData> {
  private users: UserData[] = [];

  constructor(private filePath: string) {
    const content = readFileSync(filePath, "utf-8").trim();
    const [headerLine, ...lines] = content.split("\n");

    const headers = headerLine.split(",") as (keyof UserData)[];

    this.users = lines.map(line => {
      const values = line.split(",");
      const obj: Partial<UserData> = {};

      headers.forEach((key, idx) => {
        const value = values[idx];
        if (key === "id") obj[key] = Number(value);
        else obj[key] = value;
      });

      return obj as UserData;
    });
  }
  *[Symbol.iterator](): Iterator<UserData> {
    for (const user of this.users) {
      yield user;
     }
  }
  
}
