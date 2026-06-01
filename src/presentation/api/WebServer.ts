import { serve, type ServerType } from "@hono/node-server";
import { OpenAPIHono } from "@hono/zod-openapi";

type StartServerOptions = {
  port: number;
};

export class WebServer {
  private server?: ServerType;

  constructor(
    private readonly app: OpenAPIHono<{ Variables: { userId: string } }>,
    private readonly options: StartServerOptions,
  ) {}

  start(): void {
    this.server = serve({
      fetch: this.app.fetch,
      port: this.options.port,
    });

    console.log(`🚀 API running on http://localhost:${this.options.port}`);

    this.registerShutdown();
  }

  private registerShutdown(): void {
    const shutdown = () => {
      console.log("🛑 Shutting down API...");

      if (!this.server) {
        process.exit(0);
        return;
      }

      this.server.close(() => {
        console.log("✅ HTTP server closed");
        process.exit(0);
      });

      setTimeout(() => {
        console.error("⚠️ Forced shutdown");
        process.exit(1);
      }, 5000);
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  }
}
