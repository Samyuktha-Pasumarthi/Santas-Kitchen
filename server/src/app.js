const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const authRoutes = require("./routes/authRoutes");
const aiRoutes = require("./routes/aiRoutes"); // <-- add this
const recipeRoutes = require("./routes/recipeRoutes");

const app = express();

app.use(helmet());
app.use(cors({
  origin: [
    "https://santas-kitchen-gamma.vercel.app",
    "http://localhost:5173"
  ],
  credentials: true
}));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes); // <-- add this
app.use("/api/recipes", recipeRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Santa's Kitchen API is running" });
});

module.exports = app;