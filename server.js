const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const cookSessionRoutes = require("./routes/cookSessions");
const ratingRoutes = require("./routes/ratings");
const leaderboardRoutes = require("./routes/leaderboard");

const app = express();
app.use(express.json());

// Allow Vercel Frontend domain
app.use(
  cors({
    origin: ["https://cookrank-frontend.vercel.app"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// MongoDB Connect (Atlas)
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB Error:", err));

// Routes
app.get("/", (req, res) => {
  res.send("API running...");
});

app.use("/api/auth", authRoutes);
app.use("/api/cook-sessions", cookSessionRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/leaderboard", leaderboardRoutes);

// PORT for Render
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
