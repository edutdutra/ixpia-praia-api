import { SeedBeaches } from "./beach.seeder.ts";
import { Mongo } from "../mongo/client.ts";

export class Seeder {
  private static beachSeeder = new SeedBeaches();

  static async run() {
    try {
      await Mongo.connect();

      console.log("🌱 Start Seeding");

      await this.beachSeeder.run();

      console.log("🌱 Seeding finished");
      process.exit(0);
    } catch (error) {
      console.error("❌ Seeding failed", error);
      process.exit(1);
    }
  }
}

Seeder.run();
