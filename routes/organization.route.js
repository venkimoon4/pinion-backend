const express = require("express");
const {
  createOrganization,
  updateOrganization,
  deleteOrganization,
  fetchOrganizations,
} = require("../controllers/organization.controller");
const {
  authenticateToken,
} = require("../middlewares/authentication.middleware");

const router = express.Router();

router.post("/v1/create-organization", authenticateToken, createOrganization);

router.patch("/v1/update-organization", authenticateToken, updateOrganization);

router.delete("/v1/delete-organization", authenticateToken, deleteOrganization);

router.get("/v1/fetch-organizations", authenticateToken, fetchOrganizations);

module.exports = router;
