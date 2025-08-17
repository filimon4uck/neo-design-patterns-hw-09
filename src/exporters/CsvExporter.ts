import { DataExporter } from "./DataExporter";
import { writeFileSync, existsSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { UserData } from "../data/UserData";

export class CsvExporter extends DataExporter {
  protected render(): string {
    const headers = Object.keys(this.data[0]) as (keyof UserData)[];
    const headersLine = headers.join(",")
    const content = this.data.map(user => headers.map(h => String(user[h])).join(","));
    return headersLine + "\n" + content.join("\n")
    
  }

  protected save(): void {
    const filePath = join("dist", "users.csv")
    const folderPath = dirname(filePath)

    if (!existsSync(folderPath)) {
      mkdirSync(folderPath, { recursive: true })
    }
      writeFileSync(filePath, this.result,"utf-8")
      console.log(`File saved: ${filePath}`)
    
  }
}