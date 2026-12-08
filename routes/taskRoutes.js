const express = require("express");

const router = express.Router();

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats
} = require("../controllers/taskController");

// Create
router.post("/", createTask);

// Statistics
router.get("/stats", getTaskStats);

// Read all
router.get("/", getTasks);

// Read single
router.get("/:id", getTaskById);

// Update
router.patch("/:id", updateTask);

// Delete
router.delete("/:id", deleteTask);

module.exports = router;