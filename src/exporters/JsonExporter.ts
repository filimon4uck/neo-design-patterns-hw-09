import { DataExporter } from "./DataExporter";
import { writeFileSync, existsSync, mkdirSync } from "fs";
import { dirname, join } from "path";

export class JsonExporter extends DataExporter {
  protected render(): string {
    return JSON.stringify(this.data, null,2)
  }

  protected save(): void {
    const filePath = join("dist", "users.json")
    const folderPath = dirname(filePath)

    if (!existsSync(folderPath)) { 
      mkdirSync(folderPath, {recursive:true})
    }
    writeFileSync(filePath, this.result, "utf8")
    console.log(`File saved: ${filePath}`)
  }
}
