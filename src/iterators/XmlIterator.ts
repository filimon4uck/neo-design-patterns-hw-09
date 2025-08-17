import { readFileSync } from "fs";
import { UserData } from "../data/UserData";
import { XMLParser } from "fast-xml-parser";

export class XmlIterator implements Iterable<UserData> {
  private users: UserData[] = [];
  constructor(private filePath: string) { 
    const content = readFileSync(filePath, "utf-8");

    const parser = new XMLParser({
      ignoreAttributes: false,
      parseTagValue: true
    });
    const parsed = parser.parse(content)

    this.users = parsed.users.user.map((u: any) => ({
      id: Number(u.id),
      name: String(u.name),
      email: String(u.email),
      phone: String(u.phone),
    }));
  }
  *[Symbol.iterator](): Iterator<UserData> {
    for (const user of this.users) { 
      yield user
    }
  }
}
