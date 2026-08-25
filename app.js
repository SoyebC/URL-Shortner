import express from "express";
import morgan from "morgan";
import helmet from "helmet";

const app = express();
// middlewares
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(helmet());

app.set("view engine", "ejs");
app.set("views", "./src/views");
// import routes
import urlRouter from "./src/routes/url.routes.js";

app.get("/", (req, res) => {
  res.render("home");
});

app.use("/api/v1", urlRouter);
export default app;
