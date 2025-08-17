import { UserData } from "../data/UserData";
import fetch from "node-fetch"
export abstract class DataExporter {
  private fetched_data: any[] = []
  protected data: UserData[] = [];
  protected result: string = "";

  public async export() {
    await this.load()
    this.transform()
    this.beforeRender()
    this.result = this.render()
    this.afterRender()
    this.save()
  }

  protected async load():Promise<void> {
    const result = await fetch("https://jsonplaceholder.typicode.com/users")
    const json:unknown = await result.json()
    this.fetched_data = json as any[]
    
  }

  protected transform() {
    this.data = this.fetched_data.map((user: any) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone
    })).sort((a, b) => a.name.localeCompare(b.name));
  }

  protected beforeRender() {
    // hook
  }

  protected afterRender() {
    // hook
  }

  protected abstract render(): string;
  protected abstract save(): void;
}
