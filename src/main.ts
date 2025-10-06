import { envs } from "./config/envs.js";
import { AppRoutes } from "./routes/routes.js";
import { Server } from "./server/server.js";

(async () => {
  main();
})();

async function main() {
  const server = new Server({
    port: envs.PORT,
    routes: AppRoutes.routes(),
  });

  server.start();
}
