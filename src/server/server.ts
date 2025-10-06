import express, { Router } from "express";

interface Options {
  port: number;
  routes: Router;
}

export class Server {
  private app = express();
  private readonly port: number;
  private readonly appRoutes: Router;

  constructor(options: Options) {
    const { port, routes } = options;
    this.port = port;
    this.appRoutes = routes;
  }

  async start() {
    this.app.use(this.appRoutes);

    this.app.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`);
    });
  }
}
