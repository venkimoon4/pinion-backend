const { handleAsync } = require("../middlewares/async-handler.middleware");
const ModuleServices = require("../services/module.service");
const TaskServices = require("../services/task.service");
const _ = require("lodash");
const {
  throwAPIError,
  responseMessages,
  statusCodes,
  buildResponse,
} = require("../utils/constants");
const { Op } = require("sequelize");
const ProjectServices = require("../services/project.service");
const { Projects } = require("../models");
const regex = /[^a-zA-Z0-9 -]/g;

const createTask = handleAsync(async (req, res) => {
  const { accountId } = req.auth;
  const { taskName, moduleId, deadline, priority, description } = req.body;

  if (_.isEmpty(taskName)) {
    throwAPIError(responseMessages.fieldIsRequired("Task name"));
  }

  if (regex.test(taskName)) {
    throwAPIError(responseMessages.fieldIsInvalid("Task name"));
  }

  if (_.isEmpty(moduleId)) {
    throwAPIError(responseMessages.fieldIsRequired("Module id"));
  }

  if (regex.test(moduleId)) {
    throwAPIError(responseMessages.fieldIsInvalid("Module id"));
  }

  let findModule = await ModuleServices.findOne({
    where: { id: moduleId, accountId },
    include: [
      {
        model: Projects,
        as: "project",
        attributes: ["id", "projectName"],
      },
    ],
  });

  if (_.isEmpty(findModule)) {
    throwAPIError(responseMessages.fieldNotFound("Module"));
  }

  const duplicate = await TaskServices.findOne({
    where: {
      organizationId: findModule.organizationId,
      projectId: findModule.project.id,
      projectName: findModule.project.projectName,
      moduleId,
      accountId,
      taskName,
    },
    raw: true,
  });

  if (!_.isEmpty(duplicate)) {
    throwAPIError("This task already exist");
  }

  const query = {
    organizationId: findModule.organizationId,
    projectId: findModule.project.id,
    projectName: findModule.project.projectName,
    moduleId,
    accountId,
    taskName,
    deadline: deadline ? new Date(deadline) : null,
    status: "PENDING",
    priority: priority || "MED",
    description: description || "",
    assignees: [],
  };

  await TaskServices.create(query);

  await ModuleServices.increment("tasksCount", {
    id: 1,
    where: {
      id: moduleId,
    },
  });

  await ProjectServices.increment("tasksCount", {
    id: 1,
    where: {
      id: findModule.projectId,
    },
  });

  return res.status(statusCodes.CREATED).json(
    buildResponse("S", statusCodes.CREATED, "Task created successfully", {
      message: "Task created successfully",
    }),
  );
});

const assignTask = handleAsync(async (req, res) => {
  const { accountId } = req.auth;
  const { taskId, assignees } = req.body;

  if (_.isEmpty(taskId)) {
    throwAPIError(responseMessages.fieldIsRequired("Task id"));
  }

  if (!_.isArray(assignees)) {
    throwAPIError(responseMessages.fieldDataTypeInvalid("Assignees", "Array"));
  }

  const findTask = await TaskServices.findOne({
    where: { id: taskId, accountId },
    raw: true,
  });

  if (_.isEmpty(findTask)) {
    throwAPIError(responseMessages.fieldNotFound("Task"));
  }

  const query = {
    assignees,
  };

  const update = await TaskServices.update(query, {
    where: { id: taskId, accountId },
  });

  if (!update) {
    throwAPIError("Failed to update the assignees");
  }

  return res.status(statusCodes.OK).json(
    buildResponse("S", statusCodes.OK, "Assignees updated successfully", {
      message: "Assignees updated successfully",
    }),
  );
});

const updateTask = handleAsync(async (req, res) => {
  const { taskId, taskName, deadline, status, priority, description } =
    req.body;

  if (_.isEmpty(taskId)) {
    throwAPIError(responseMessages.fieldIsRequired("Task id"));
  }

  let query = {};

  if (!_.isEmpty(taskName)) {
    query.taskName = taskName;
  }

  if (!_.isEmpty(description)) {
    query.description = description;
  }

  if (!_.isEmpty(deadline)) {
    query.deadline = new Date(deadline);
  }

  if (!_.isEmpty(status)) {
    if (
      ["COMPLETED", "PENDING", "HOLD", "IN-REVIEW", "REJECTED"].includes(status)
    ) {
      query.status = status;
    }
  }

  if (!_.isEmpty(priority)) {
    if (!["LOW", "MED", "HIGH"].includes(priority)) {
      query.priority = priority;
    }
  }

  if (_.isEmpty(query)) {
    throwAPIError("No fields sent to update");
  }

  const findTask = await TaskServices.findOne({
    where: { id: taskId },
    raw: true,
  });

  if (_.isEmpty(findTask)) {
    throwAPIError(responseMessages.fieldNotFound("Task"));
  }

  const update = await TaskServices.update(query, {
    where: { id: taskId },
  });

  if (update[0] === 0) {
    throwAPIError("Failed to update the task");
  }

  if (query?.status) {
    if (findTask.status !== "COMPLETED" && query?.status === "COMPLETED") {
      await ModuleServices.increment("completedTasksCount", {
        by: 1,
        where: {
          id: findTask.moduleId,
        },
      });
      await ProjectServices.increment("completedTasksCount", {
        by: 1,
        where: {
          id: findTask.projectId,
        },
      });
    } else if (
      findTask.status === "COMPLETED" &&
      query?.status !== "COMPLETED"
    ) {
      await ModuleServices.decrement("completedTasksCount", {
        by: 1,
        where: {
          id: findTask.moduleId,
        },
      });
      await ProjectServices.decrement("completedTasksCount", {
        by: 1,
        where: {
          id: findTask.projectId,
        },
      });
    }
  }

  return res.status(statusCodes.OK).json(
    buildResponse("S", statusCodes.OK, "Task updated successfully", {
      message: "Task updated successfully",
    }),
  );
});

const deleteTask = handleAsync(async (req, res) => {
  const { accountId } = req.auth;
  const { taskId } = req.body;

  if (_.isEmpty(taskId)) {
    throwAPIError(responseMessages.fieldIsRequired("Task id"));
  }

  const findTask = await TaskServices.findOne({ where: { id: taskId } });

  if (_.isEmpty(findTask)) {
    throwAPIError(responseMessages.fieldNotFound("Task"));
  }

  const query = await TaskServices.destroy({
    where: { id: taskId, accountId },
  });

  if (query === 0) {
    throwAPIError("Failed delete the task");
  }

  await ModuleServices.decrement("tasksCount", {
    id: 1,
    where: {
      id: findTask.moduleId,
    },
  });

  await ProjectServices.decrement("tasksCount", {
    id: 1,
    where: {
      id: findTask.projectId,
    },
  });

  if (findTask.status === "COMPLETED") {
    await ModuleServices.decrement("completedTasksCount", {
      id: 1,
      where: {
        id: findTask.moduleId,
      },
    });
    await ProjectServices.decrement("completedTasksCount", {
      id: 1,
      where: {
        id: findTask.projectId,
      },
    });
  }

  return res.status(statusCodes.OK).json(
    buildResponse("S", statusCodes.OK, "Task deleted successfully", {
      message: "Task deleted successfully",
    }),
  );
});

const fetchTasks = handleAsync(async (req, res) => {
  const { accountId, email } = req.auth;
  let { page, limit, moduleId } = req.query;

  page = Number(page) || 1;
  limit = Number(limit) || 10;
  const skip = (page - 1) * limit;

  let query = {
    [Op.or]: [
      {
        accountId,
      },
      {
        assignees: {
          [Op.contains]: [email],
        },
      },
    ],
  };

  if (!_.isEmpty(moduleId)) {
    query.moduleId = moduleId;
  }

  const { count, rows } = await TaskServices.findAndCountAll({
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
    buildResponse("S", statusCodes.OK, "Tasks fetched successfully", {
      totalCount,
      totalPages,
      length,
      page,
      data,
    }),
  );
});

module.exports = {
  createTask,
  assignTask,
  updateTask,
  deleteTask,
  fetchTasks,
};
