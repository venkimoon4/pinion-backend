const express = require("express");
const {
  registerAccount,
  fetchAccountDetails,
} = require("../controllers/account.controller");
const {
  authenticateToken,
} = require("../middlewares/authentication.middleware");

const router = express.Router();

router.post("/v1/register-account", registerAccount);

router.get("/v1/fetch-account-details", authenticateToken, fetchAccountDetails);

module.exports = router;
