const OrganizationServices = require("../services/organization.service.js");
const _ = require("lodash");
const { handleAsync } = require("../middlewares/async-handler.middleware.js");
const {
  throwAPIError,
  responseMessages,
  statusCodes,
  buildResponse,
} = require("../utils/constants");
const regex = /[^a-zA-Z0-9 -]/g;

const createOrganization = handleAsync(async (req, res) => {
  const { accountId } = req.auth;
  const { entityName } = req.body;

  if (_.isEmpty(entityName)) {
    throwAPIError(responseMessages.fieldIsRequired("Entity name"));
  }

  if (regex.test(entityName)) {
    throwAPIError(responseMessages.fieldIsInvalid("Entity name"));
  }

  const duplicate = await OrganizationServices.findOne({
    where: { entityName: entityName.toUpperCase(), accountId: accountId },
    raw: true,
  });

  if (!_.isEmpty(duplicate)) {
    throwAPIError("Organization with this name already exist");
  }

  let query = {
    entityName: entityName.toUpperCase(),
    accountId: accountId,
    projectsCount: 0,
  };

  await OrganizationServices.create(query);

  return res
    .status(statusCodes.CREATED)
    .json(
      buildResponse(
        "S",
        statusCodes.CREATED,
        "Organization created successfully",
        { message: "Organization created successfully" },
      ),
    );
});

const updateOrganization = handleAsync(async (req, res) => {
  const { accountId } = req.auth;
  const { organizationId, entityName } = req.body;

  if (_.isEmpty(organizationId)) {
    throwAPIError(responseMessages.fieldIsRequired("Organization id"));
  }

  if (_.isEmpty(entityName)) {
    throwAPIError(responseMessages.fieldIsRequired("Entity id"));
  }

  const query = {
    entityName: entityName.toUpperCase(),
  };

  const update = await OrganizationServices.update(query, {
    where: {
      id: organizationId,
      accountId,
    },
  });

  if (update[0] === 0) {
    throwAPIError("Failed to update the organization");
  }

  return res.status(statusCodes.OK).json(
    buildResponse("S", statusCodes.OK, "Organization updated successfully", {
      message: "Organization updated successfully",
    }),
  );
});

const deleteOrganization = handleAsync(async (req, res) => {
  const { accountId } = req.auth;
  const { organizationId } = req.body;

  if (_.isEmpty(organizationId)) {
    throwAPIError(responseMessages.fieldIsRequired("Organization id"));
  }

  const query = await OrganizationServices.destroy({
    where: {
      id: organizationId,
      accountId,
    },
  });

  if (query === 0) {
    throwAPIError("Failed to delete the organization");
  }

  return res.status(statusCodes.OK).json(
    buildResponse("S", statusCodes.OK, "Organization deleted successfully", {
      message: "Organization deleted successfully",
    }),
  );
});

const fetchOrganizations = handleAsync(async (req, res) => {
  const { accountId } = req.auth;
  let { page, limit } = req.query;

  page = Number(page) || 1;
  limit = Number(limit) || 10;
  const skip = (page - 1) * limit;

  const { count, rows } = await OrganizationServices.findAndCountAll({
    where: {
      accountId,
    },
    attributes: {
      exclude: ["accountId"],
    },
    offset: skip,
    limit: limit,
    raw: true,
  });

  const totalPages = Math.ceil(count / limit);
  const totalCount = count;
  const length = rows.length;
  const data = rows;

  return res.status(statusCodes.OK).json(
    buildResponse("S", statusCodes.OK, "Organizations fetched successfully", {
      totalCount,
      totalPages,
      length,
      page,
      data,
    }),
  );
});

module.exports = {
  createOrganization,
  updateOrganization,
  deleteOrganization,
  fetchOrganizations,
};
