const express = require("express");
const {
  createTask,
  assignTask,
  updateTask,
  deleteTask,
  fetchTasks,
} = require("../controllers/task.controller");
const {
  authenticateToken,
} = require("../middlewares/authentication.middleware");

const router = express.Router();

router.post("/v1/create-tasks", authenticateToken, createTask);

router.patch("/v1/assign-task", authenticateToken, assignTask);

router.put("/v1/update-task", authenticateToken, updateTask);

router.delete("/v1/delete-task", authenticateToken, deleteTask);

router.get("/v1/fetch-tasks", authenticateToken, fetchTasks);

module.exports = router;
