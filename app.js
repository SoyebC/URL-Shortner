import express from "express";
import morgan from "morgan";
import helmet from "helmet";

const app = express();
// middlewares
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(helmet());

// import routes
import urlRouter from "./src/routes/url.routes.js";

app.use("/api/v1", urlRouter);
export default app;
