import mongoose from "mongoose";

export class Mongo {
  static async connect() {
    try {
      console.log("connect with Mongodb...");

      // ToDo - reformular o .env
      await mongoose.connect(process.env.MONGODB_URI || "");

      console.log("Mongodb connected...");
    } catch (error) {
      console.error("Mongodb connection error: ", error);
    }
  }
}
