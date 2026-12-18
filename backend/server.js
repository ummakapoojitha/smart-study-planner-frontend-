
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Smart Study Planner Backend is Running Successfully!");
});

// MongoDB Connection
mongoose
  .connect(
    process.env.MONGO_URI ||
      "mongodb://127.0.0.1:27017/study_planner"
  )
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((error) => console.log("MongoDB Error:", error));

// Study Session Schema
const studySessionSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: true,
  },
  topic: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  duration: {
    type: Number,
    required: true,
  },
  completed: {
    type: Boolean,
    default: false,
  },
});

const StudySession = mongoose.model(
  "StudySession",
  studySessionSchema
);

// Get All Study Sessions
app.get("/api/sessions", async (req, res) => {
  try {
    const sessions = await StudySession.find().sort({ date: 1 });
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add Study Session
app.post("/api/sessions", async (req, res) => {
  try {
    const session = new StudySession(req.body);
    const savedSession = await session.save();

    res.status(201).json(savedSession);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update Study Session
app.put("/api/sessions/:id", async (req, res) => {
  try {
    const updatedSession = await StudySession.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedSession) {
      return res.status(404).json({
        message: "Session not found",
      });
    }

    res.json(updatedSession);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete Study Session
app.delete("/api/sessions/:id", async (req, res) => {
  try {
    const deletedSession = await StudySession.findByIdAndDelete(
      req.params.id
    );

    if (!deletedSession) {
      return res.status(404).json({
        message: "Session not found",
      });
    }

    res.json({
      message: "Study session deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
