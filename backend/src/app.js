import express from "express";
import cors from "cors";
import config from "./config/env.js";
import apiRoutes from "./routes/index.route.js";
import { notFound } from "./middlewares/notFound.middleware.js";
import { errorHandler } from "./middlewares/errorHandler.middleware.js";

const app = express();

app.use(
  cors({
    origin: config.cors.origin,
    credentials: config.cors.credentials,
    methods: config.cors.methods,
  })
);

// Body parsing middlewares
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Routes
app.use(`${config.api.prefix}/${config.api.version}`, apiRoutes);
app.get("/test", (req, res) => {
  return res.status(200).json({ success: true, message: "routes working" });
});

// Unknown route handler
app.use(notFound);

// Global error handler
app.use(errorHandler);

export default app;
