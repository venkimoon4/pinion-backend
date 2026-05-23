const _ = require("lodash");

const statusCodes = {
  // 2xx → Success (request worked)
  OK: 200,
  CREATED: 201,
  ACCEPTED: 202,
  NO_CONTENT: 204,

  // 3xx → Redirection
  MOVED_PERMANENTLY: 301,
  FOUND: 302,
  NOT_MODIFIED: 304,

  // 4xx → Client mistakes (bad request, auth issues, etc.)
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,

  // 5xx → Server errors
  INTERNAL_SERVER_ERROR: 500,
  NOT_IMPLEMENTED: 501,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504,
};

const responseMessages = {
  fieldIsRequired: (field) => `${field} is required`,
  fieldIsMissing: (field) => `${field} is missing`,
  fieldIsInvalid: (field) => `${field} is invalid`,
  fieldNotFound: (field) => `${field} not found`,
  fieldDataTypeInvalid: (field, dataType) =>
    `${field} datatype is invalid it must be ${dataType}`,
};

const handleErrMsg = (error, message = "Something went wrong") => {
  return error?.level === "info" ? error.message : message;
};

const throwAPIError = (message, statusCode, errorCode) => {
  const error = new Error(message || "Something went wrong");
  error.level = "info";
  error.statusCode = statusCode || statusCodes.BAD_REQUEST;
  error.errorCode = errorCode || error.statusCode;
  throw error;
};

const buildResponse = (status, code, message, response) => {
  if (!status) {
    throwAPIError(responseMessages.fieldIsRequired("Status"));
  }
  if (!["S", "F"].includes(status)) {
    throwAPIError(responseMessages.fieldDataTypeInvalid("Status", "S or F"));
  }
  if (!_.isInteger(code)) {
    throwAPIError(responseMessages.fieldDataTypeInvalid("Code", "Integer"));
  }
  if (!message) {
    throwAPIError(responseMessages.fieldIsMissing("Message"));
  }
  if (!response) {
    throwAPIError(responseMessages.fieldIsRequired("Response"));
  }
  if (!_.isObject(response)) {
    throwAPIError(responseMessages.fieldDataTypeInvalid("Response", "Object"));
  }
  return { status, code, message, response };
};

const globalErrorHandler = (error, req, res, next) => {
  const message = handleErrMsg(error);
  return res.status(error.statusCode || statusCodes.INTERNAL_SERVER_ERROR).json(
    buildResponse(
      "F",
      error.errorCode || statusCodes.INTERNAL_SERVER_ERROR,
      message,
      {
        message: error.message,
      },
    ),
  );
};

module.exports = {
  statusCodes,
  responseMessages,
  throwAPIError,
  buildResponse,
  globalErrorHandler,
};
