const express = require("express");
const {
  createModule,
  updateModule,
  deleteModule,
  fetchModules,
} = require("../controllers/module.controller");
const {
  authenticateToken,
} = require("../middlewares/authentication.middleware");

const router = express.Router();

router.post("/v1/create-module", authenticateToken, createModule);

router.patch("/v1/update-module", authenticateToken, updateModule);

router.delete("/v1/delete-module", authenticateToken, deleteModule);

router.get("/v1/fetch-modules/:projectId", authenticateToken, fetchModules);

module.exports = router;
