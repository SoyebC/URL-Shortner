import { connectDB } from "./src/db/index.db.js";
import app from "./app.js";
import dotenv from "dotenv";
const PORT = process.env.PORT || 4002;
dotenv.config();

connectDB().then(() => {
  try {
    app.listen(PORT, () => {
      console.log(`Your server is on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log("Database connection error", error);
    process.exit(1);
  }
});
