const AccountServices = require("../services/account.service.js");
const FirebaseServices = require("../firebase/firebase.js");
const OTPServices = require("../services/otp.service.js");
const db = require("../config/db.js");
const { handleAsync } = require("../middlewares/async-handler.middleware");
const {
  throwAPIError,
  responseMessages,
  statusCodes,
  buildResponse,
} = require("../utils/constants");
const { generateAccountId } = require("../utils/random-unique-ids.js");
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const _ = require("lodash");
const { hash } = require("../utils/helpers.js");

const registerAccount = handleAsync(async (req, res) => {
  const { email, password, firstName, lastName, otp } = req.body;

  if (_.isEmpty(email)) {
    throwAPIError(responseMessages.fieldIsRequired("Email"));
  }

  if (_.isEmpty(password)) {
    throwAPIError(responseMessages.fieldIsRequired("Password"));
  }

  if (_.isEmpty(firstName)) {
    throwAPIError(responseMessages.fieldIsRequired("First name"));
  }

  if (_.isEmpty(lastName)) {
    throwAPIError(responseMessages.fieldIsRequired("Last name"));
  }

  if (!emailRegex.test(email)) {
    throwAPIError(responseMessages.fieldIsInvalid("Email"));
  }

  if (!(password.length >= 6)) {
    throwAPIError("Password length must be at least 6");
  }

  if (_.isEmpty(otp)) {
    throwAPIError("OTP is required");
  }

  if (!(otp.length >= 6)) {
    throwAPIError("OTP length must be 6 digits");
  }

  const findOtp = await OTPServices.findOne({
    where: { value: email.toLowerCase() },
    raw: true,
  });

  if (!findOtp) {
    throwAPIError(
      "Email verification not found , please send otp for mail verification",
    );
  }

  const now = new Date();

  if (now > findOtp.expiredAt) {
    throwAPIError("OTP expired , Please send a new OTP and try again.");
  }

  if (findOtp.otp !== hash(otp)) {
    throwAPIError("Invalid OTP , please enter a valid OTP.");
  }

  const findDuplicate = await AccountServices.findOne({
    where: { email: email.toLowerCase() },
    raw: true,
  });

  if (!_.isEmpty(findDuplicate)) {
    throwAPIError("Email is already register for an account..");
  }

  const query = {
    providerId: "",
    accountId: generateAccountId(),
    email: email.toLowerCase(),
    fullName: `${firstName} ${lastName}`,
    firstName,
    lastName,
  };

  const transaction = await db.transaction();
  try {
    const createAccount = await FirebaseServices.auth().createUser({
      disabled: false,
      email: query.email,
      displayName: query.fullName,
      emailVerified: true,
      password: password,
    });

    query.providerId = createAccount.uid;

    const saveAccount = await AccountServices.create(query, {
      transaction,
    });

    await OTPServices.destroy(
      { where: { value: email.toLowerCase() } },
      { transaction },
    );

    await FirebaseServices.auth().setCustomUserClaims(query.providerId, {
      role: "USER",
      accountId: saveAccount.id,
    });

    await transaction.commit();

    return res.status(statusCodes.CREATED).json(
      buildResponse("S", statusCodes.CREATED, "Account Register Successfully", {
        message: "Account Register Successfully",
      }),
    );
  } catch (error) {
    await transaction.rollback();
    if (query.providerId !== "") {
      await FirebaseServices.auth()
        .deleteUser(query.providerId)
        .catch((error) => null);
    }
    throw error;
  }
});

const fetchAccountDetails = handleAsync(async (req, res) => {
  const { accountId } = req.auth;

  const findAccount = await AccountServices.findByPk(accountId, { raw: true });

  if (_.isEmpty(findAccount)) {
    throwAPIError(responseMessages.fieldNotFound("Account"));
  }

  return res
    .status(statusCodes.OK)
    .json(
      buildResponse(
        "S",
        statusCodes.OK,
        "Account details fetched successfully",
        { account: findAccount },
      ),
    );
});

module.exports = {
  registerAccount,
  fetchAccountDetails,
};
