import { Hono } from "hono";
import { logger } from "hono/logger";
import { cors } from "hono/cors";
import componentsRouter from "./routes/components";

const app = new Hono();

app.use("*", logger());
app.use("*", cors());

app.route("/components", componentsRouter);

app.get("/", (c) => {
  return c.json({
    message: "Welcome to CSS Forge API",
    status: "healthy",
  });
});

export default app;
