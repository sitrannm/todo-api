import express from "express";
import logger from "./middleware/logger.js";
import todosRouter from "./routes/todos.js";

const app = express();

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.json({ message: "Todo API is running" });
});

app.use("/todos", todosRouter);

app.get("/boom", () => {
  throw new Error("Something broke");
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, (err) => {
  if (err) {
    console.error("Could not start server:", err.message);
    process.exit(1);
  }
  console.log(`Server running on http://localhost:${PORT}`);
});
