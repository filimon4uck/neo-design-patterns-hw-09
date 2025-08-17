import { DataExporter } from "./DataExporter";
import { writeFileSync, existsSync, mkdirSync } from "fs";
import { dirname, join } from "path";

export class XmlExporter extends DataExporter {
  protected render(): string {
    if (this.data.length === 0) return "<users></users>";

    const xmlItems = this.data.map(user => {
      const fields = Object.entries(user)
        .map(([key, value]) => `<${key}>${String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</${key}>`)
        .join("\n    ");
      return `<user>\n    ${fields}\n  </user>`;
    });

    return `<users>\n${xmlItems.join("\n")}\n</users>`;
    }



  protected afterRender(): void {
    this.result += `\\n<!-- Експорт згенеровано: ${new Date().toISOString()} -->`;
  }

  protected save(): void {
    const filePath = join("dist", "users.xml")
    const folderPath = dirname(filePath)

    if (!existsSync(folderPath)) { 
      mkdirSync(folderPath, {recursive:true})
    }
    writeFileSync(filePath, this.result, "utf8")
    console.log(`File saved: ${filePath}`)
  }
  }