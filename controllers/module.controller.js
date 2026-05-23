const { handleAsync } = require("../middlewares/async-handler.middleware");
const ModuleServices = require("../services/module.service");
const ProjectServices = require("../services/project.service");
const _ = require("lodash");
const {
  throwAPIError,
  responseMessages,
  statusCodes,
  buildResponse,
} = require("../utils/constants");
const regex = /[^a-zA-Z0-9 -]/g;

const createModule = handleAsync(async (req, res) => {
  const { accountId } = req.auth;
  const { moduleName, projectId, description } = req.body;

  if (_.isEmpty(moduleName)) {
    throwAPIError(responseMessages.fieldIsRequired("Module name"));
  }

  if (regex.test(moduleName)) {
    throwAPIError(responseMessages.fieldIsInvalid("Module name"));
  }

  if (_.isEmpty(projectId)) {
    throwAPIError(responseMessages.fieldIsRequired("Project id"));
  }

  if (regex.test(projectId)) {
    throwAPIError(responseMessages.fieldIsInvalid("Project id"));
  }

  const findProject = await ProjectServices.findOne({
    where: { accountId, id: projectId },
    raw: true,
  });

  if (_.isEmpty(findProject)) {
    throwAPIError(responseMessages.fieldNotFound("Project"));
  }

  const duplicate = await ModuleServices.findOne({
    where: {
      organizationId: findProject.organizationId,
      projectId: projectId,
      accountId,
      moduleName: moduleName.toUpperCase(),
    },
    raw: true,
  });

  if (!_.isEmpty(duplicate)) {
    throwAPIError("Module already exist");
  }

  const query = {
    organizationId: findProject.organizationId,
    projectId: projectId,
    accountId,
    moduleName: moduleName.toUpperCase(),
    description: description || "",
  };

  await ModuleServices.create(query);

  await ProjectServices.increment("modulesCount", {
    by: 1,
    where: {
      id: projectId,
    },
  });

  return res.status(statusCodes.CREATED).json(
    buildResponse("S", statusCodes.CREATED, "Module created successfully", {
      message: "Module created successfully",
    }),
  );
});

const updateModule = handleAsync(async (req, res) => {
  const { accountId } = req.auth;
  const { moduleId, moduleName, description } = req.body;

  if (_.isEmpty(moduleId)) {
    throwAPIError(responseMessages.fieldIsRequired("Module id"));
  }

  let query = {};

  if (!_.isEmpty(moduleName)) {
    query.moduleName = moduleName.toUpperCase();
  }

  if (!_.isEmpty(description)) {
    query.description = description;
  }

  if (_.isEmpty(query)) {
    throwAPIError("No fields sent to update");
  }

  const update = await ModuleServices.update(query, {
    where: { id: moduleId, accountId },
  });

  if (update[0] === 0) {
    throwAPIError("Failed to update the module");
  }

  return res.status(statusCodes.OK).json(
    buildResponse("S", statusCodes.OK, "Module updated successfully", {
      message: "Module updated successfully",
    }),
  );
});

const deleteModule = handleAsync(async (req, res) => {
  const { accountId } = req.auth;
  const { moduleId } = req.body;

  if (_.isEmpty(moduleId)) {
    throwAPIError(responseMessages.fieldIsRequired("Module id"));
  }

  const findModule = await ModuleServices.findOne({ where: { id: moduleId } });

  if (_.isEmpty(findModule)) {
    throwAPIError(responseMessages.fieldNotFound("Module"));
  }

  const query = await ModuleServices.destroy({
    where: { id: moduleId, accountId },
  });

  if (query === 0) {
    throwAPIError("Failed to delete module");
  }

  await ProjectServices.decrement(
    {
      modulesCount: 1,
      tasksCount: findModule.tasksCount,
      completedTasksCount: findModule.completedTasksCount,
    },
    {
      where: {
        id: findModule.projectId,
      },
    },
  );

  return res.status(statusCodes.OK).json(
    buildResponse("S", statusCodes.OK, "Module deleted successfully", {
      message: "Module deleted successfully",
    }),
  );
});

const fetchModules = handleAsync(async (req, res) => {
  const { accountId } = req.auth;
  const { projectId } = req.params;
  let { page, limit } = req.query;

  page = Number(page) || 1;
  limit = Number(limit) || 10;
  const skip = (page - 1) * limit;

  let query = {
    accountId,
    projectId,
  };

  const { count, rows } = await ModuleServices.findAndCountAll({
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
    buildResponse("S", statusCodes.OK, "Modules fetched successfully", {
      totalCount,
      totalPages,
      length,
      page,
      data,
    }),
  );
});

module.exports = {
  createModule,
  updateModule,
  deleteModule,
  fetchModules,
};
