const OTPServices = require("../services/otp.service.js");
const AccountServices = require("../services/account.service.js");
const FirebaseServices = require("../firebase/firebase.js");
const MailServices = require("../services/mail.service.js");
const _ = require("lodash");
const { handleAsync } = require("../middlewares/async-handler.middleware.js");
const {
  throwAPIError,
  responseMessages,
  statusCodes,
  buildResponse,
} = require("../utils/constants.js");
const { generateOTP } = require("../utils/random-unique-ids.js");
const { hash } = require("../utils/helpers.js");
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const sendMailOTP = handleAsync(async (req, res) => {
  const { name, email } = req.body;

  if (_.isEmpty(name)) {
    throwAPIError(responseMessages.fieldIsRequired("Name"));
  }

  if (_.isEmpty(email)) {
    throwAPIError(responseMessages.fieldIsRequired("Email"));
  }

  if (!emailRegex.test(email)) {
    throwAPIError(responseMessages.fieldIsInvalid("Email"));
  }

  const findDuplicate = await FirebaseServices.auth()
    .getUserByEmail(email.toLowerCase())
    .catch((error) => null);

  if (!_.isEmpty(findDuplicate)) {
    throwAPIError("Email is already registered with us for an account");
  }

  const otp = generateOTP();

  const response = await MailServices.sendOTP({ name, email, otp });

  if (response?.message) {
    throwAPIError(response.message);
  }

  await OTPServices.destroy({
    where: { value: email.toLowerCase(), type: "EMAIL" },
  });

  await OTPServices.create({
    value: email.toLowerCase(),
    type: "EMAIL",
    otp: hash(otp),
    expiredAt: new Date(Date.now() + 5 * 60 * 1000),
  });

  return res.status(statusCodes.OK).json(
    buildResponse("S", statusCodes.OK, "OTP sent successfully to your mail", {
      message: "OTP sent successfully to your mail",
    }),
  );
});

module.exports = {
  sendMailOTP,
};
