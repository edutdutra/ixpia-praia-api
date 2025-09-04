import { app } from "./app.ts";
import { Mongo } from "./database/mongo/client.ts";

class Server {
  static async start() {
    await Mongo.connect();

    app.listen({ port: 3333, host: "0.0.0.0" }).then(() => {
      console.log("HTTP server running!");
    });
  }
}

Server.start();
