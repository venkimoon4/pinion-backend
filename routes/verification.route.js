const express = require("express");
const { sendMailOTP } = require("../controllers/verification.controller");

const router = express.Router();

router.post("/v1/mail/send-otp", sendMailOTP);

module.exports = router;
