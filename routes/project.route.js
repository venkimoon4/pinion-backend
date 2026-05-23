const express = require("express");
const {
  createProject,
  updateProject,
  deleteProject,
  fetchProjects,
} = require("../controllers/project.controller");
const {
  authenticateToken,
} = require("../middlewares/authentication.middleware");

const router = express.Router();

router.post("/v1/create-project", authenticateToken, createProject);

router.put("/v1/update-project", authenticateToken, updateProject);

router.delete("/v1/delete-project", authenticateToken, deleteProject);

router.get(
  "/v1/fetch-projects/:organizationId",
  authenticateToken,
  fetchProjects,
);

module.exports = router;
