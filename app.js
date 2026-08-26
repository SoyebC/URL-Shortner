import express from "express";
import morgan from "morgan";
import helmet from "helmet";
import path from "path";
import { fileURLToPath } from "url";

import urlRouter from "./src/routes/url.routes.js";

const app = express();

// ES module __dirname setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));
app.use(helmet());

// Static files
app.use(express.static(path.join(__dirname, "src", "public")));

// EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));

// Home page
app.get("/", (req, res) => {
  res.render("home");
});

// API routes
app.use("/api/v1", urlRouter);

export default app;
