const ProjectServices = require("../services/project.service.js");
const OrganizationServices = require("../services/organization.service.js");
const TaskServices = require("../services/task.service.js");
const _ = require("lodash");
const { handleAsync } = require("../middlewares/async-handler.middleware.js");
const {
  throwAPIError,
  responseMessages,
  statusCodes,
  buildResponse,
} = require("../utils/constants");
const regex = /[^a-zA-Z0-9 -]/g;

const createProject = handleAsync(async (req, res) => {
  const { accountId } = req.auth;
  const { organizationId, projectName, category, description } = req.body;

  if (_.isEmpty(organizationId)) {
    throwAPIError(responseMessages.fieldIsRequired("Organization id"));
  }

  if (regex.test(organizationId)) {
    throwAPIError(responseMessages.fieldIsInvalid("Organization id"));
  }

  if (_.isEmpty(projectName)) {
    throwAPIError(responseMessages.fieldIsRequired("Project name"));
  }

  if (regex.test(projectName)) {
    throwAPIError(responseMessages.fieldIsInvalid("Project name"));
  }

  if (!_.isEmpty(category)) {
    if (regex.test(category)) {
      throwAPIError(responseMessages.fieldIsInvalid("Category"));
    }
  }

  const findOrganization = await OrganizationServices.findOne({
    where: { accountId, id: organizationId },
    raw: true,
  });

  if (_.isEmpty(findOrganization)) {
    throwAPIError(responseMessages.fieldNotFound("Organization"));
  }

  const duplicate = await ProjectServices.findOne({
    where: {
      organizationId,
      projectName: projectName.toUpperCase(),
      accountId,
    },
    raw: true,
  });

  if (!_.isEmpty(duplicate)) {
    throwAPIError("Project already exist with this name");
  }

  const query = {
    organizationId,
    entityName: findOrganization.entityName,
    projectName: projectName.toUpperCase(),
    accountId,
    category: category || "NA",
    description: description || "",
  };

  await ProjectServices.create(query);

  await OrganizationServices.increment("projectsCount", {
    by: 1,
    where: {
      id: organizationId,
    },
  });

  return res.status(statusCodes.CREATED).json(
    buildResponse("S", statusCodes.CREATED, "Project created successfully", {
      message: "Project created successfully",
    }),
  );
});

const updateProject = handleAsync(async (req, res) => {
  const { accountId } = req.auth;
  const { projectId, projectName, category, description } = req.body;

  if (_.isEmpty(projectId)) {
    throwAPIError(responseMessages.fieldIsRequired("Project id"));
  }

  let query = {};

  if (!_.isEmpty(projectName)) {
    query.projectName = projectName.toUpperCase();
  }

  if (!_.isEmpty(description)) {
    query.description = description;
  }

  if (!_.isEmpty(category)) {
    query.category = category.toUpperCase();
  }

  if (_.isEmpty(query)) {
    throwAPIError("No fields sent to update");
  }

  const update = await ProjectServices.update(query, {
    where: { id: projectId, accountId },
  });

  if (update[0] === 0) {
    throwAPIError("Failed to update the project");
  }

  if (!_.isEmpty(projectName)) {
    await TaskServices.update(
      { projectName: projectName.toUpperCase() },
      { where: { projectId } },
    );
  }

  return res.status(statusCodes.OK).json(
    buildResponse("S", statusCodes.OK, "Project updated successfully", {
      message: "Project updated successfully",
    }),
  );
});

const deleteProject = handleAsync(async (req, res) => {
  const { accountId } = req.auth;
  const { projectId } = req.body;

  if (_.isEmpty(projectId)) {
    throwAPIError(responseMessages.fieldIsRequired("Project id"));
  }

  const findProject = await ProjectServices.findOne({
    where: { id: projectId },
    raw: true,
  });

  if (_.isEmpty(findProject)) {
    throwAPIError(responseMessages.fieldNotFound("Project"));
  }

  const query = await ProjectServices.destroy({
    where: {
      id: projectId,
      accountId,
    },
  });

  if (query === 0) {
    throwAPIError("Failed to delete the project");
  }

  await OrganizationServices.decrement("projectsCount", {
    by: 1,
    where: {
      id: findProject.organizationId,
    },
  });

  return res.status(statusCodes.OK).json(
    buildResponse("S", statusCodes.OK, "Project deleted successfully", {
      message: "Project deleted successfully",
    }),
  );
});

const fetchProjects = handleAsync(async (req, res) => {
  const { accountId } = req.auth;
  const { organizationId } = req.params;
  let { page, limit } = req.query;

  page = Number(page) || 1;
  limit = Number(limit) || 10;
  const skip = (page - 1) * limit;

  let query = {
    accountId,
    organizationId,
  };

  const { count, rows } = await ProjectServices.findAndCountAll({
    where: query,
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
    buildResponse("S", statusCodes.OK, "Projects fetched successfully", {
      totalCount,
      totalPages,
      length,
      page,
      data,
    }),
  );
});

module.exports = {
  createProject,
  updateProject,
  deleteProject,
  fetchProjects,
};
