const FirebaseService = require("../firebase/firebase.js");
const _ = require("lodash");
const { handleAsync } = require("./async-handler.middleware.js");
const { throwAPIError, responseMessages } = require("../utils/constants.js");

const authenticateToken = handleAsync(async (req, res, next) => {
  const token = req?.headers?.authorization?.split(" ")[1] || "";
  if (_.isEmpty(token)) {
    throwAPIError(responseMessages.fieldIsRequired("Token"));
  }
  req.auth = await FirebaseService.auth().verifyIdToken(token);
  next();
});

module.exports = {
  authenticateToken,
};
