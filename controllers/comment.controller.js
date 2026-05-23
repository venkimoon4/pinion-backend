const { handleAsync } = require("../middlewares/async-handler.middleware");
const CommentServices = require("../services/comment.service");
const TaskServices = require("../services/task.service");
const _ = require("lodash");
const {
  throwAPIError,
  responseMessages,
  statusCodes,
  buildResponse,
} = require("../utils/constants");
const { Op } = require("sequelize");

const createComment = handleAsync(async (req, res) => {
  const { accountId, name, email } = req.auth;
  const { taskId, comment } = req.body;

  if (_.isEmpty(taskId)) {
    throwAPIError(responseMessages.fieldIsRequired("Task id"));
  }

  if (_.isEmpty(comment)) {
    throwAPIError(responseMessages.fieldIsRequired("Comment"));
  }

  const findTask = await TaskServices.findOne({
    where: {
      id: taskId,
      [Op.or]: [
        {
          accountId: accountId,
        },
        {
          assignees: {
            [Op.contains]: [email],
          },
        },
      ],
    },
    raw: true,
  });

  if (_.isEmpty(findTask)) {
    throwAPIError(responseMessages.fieldNotFound("Task"));
  }

  const query = {
    taskId,
    comment,
    accountId,
    name,
    email,
  };

  await CommentServices.create(query);

  await TaskServices.increment("commentsCount", {
    by: 1,
    where: {
      id: taskId,
    },
  });

  return res.status(statusCodes.CREATED).json(
    buildResponse("S", statusCodes.CREATED, "Commented added successfully", {
      message: "Commented added successfully",
    }),
  );
});

const updateComment = handleAsync(async (req, res) => {
  const { accountId } = req.auth;
  const { commentId, comment } = req.body;

  if (_.isEmpty(commentId)) {
    throwAPIError(responseMessages.fieldIsRequired("Comment id"));
  }

  if (_.isEmpty(comment)) {
    throwAPIError(responseMessages.fieldIsRequired("Comment"));
  }

  let query = {
    comment,
  };

  const update = await CommentServices.update(query, {
    where: { id: commentId, accountId },
  });

  if (update[0] === 0) {
    throwAPIError("Failed to update comment");
  }

  return res.status(statusCodes.OK).json(
    buildResponse("S", statusCodes.OK, "Comment updated successfully", {
      message: "Comment updated successfully",
    }),
  );
});

const deleteComment = handleAsync(async (req, res) => {
  const { accountId } = req.auth;
  const { commentId } = req.body;

  if (_.isEmpty(commentId)) {
    throwAPIError(responseMessages.fieldIsRequired("Comment id"));
  }

  const findComment = await CommentServices.findOne({
    where: { id: commentId },
    raw: true,
  });

  if (_.isEmpty(findComment)) {
    throwAPIError(responseMessages.fieldNotFound("Comment"));
  }

  let query = await CommentServices.destroy({
    where: { id: commentId, accountId },
  });

  if (query === 0) {
    throwAPIError("Failed to delete the comment");
  }

  await TaskServices.decrement("commentsCount", {
    by: 1,
    where: {
      id: findComment.taskId,
    },
  });

  return res.status(statusCodes.OK).json(
    buildResponse("S", statusCodes.OK, "Comment deleted successfully", {
      message: "Comment deleted successfully",
    }),
  );
});

const fetchComments = handleAsync(async (req, res) => {
  const { taskId } = req.params;
  let { page, limit } = req.query;

  page = Number(page) || 1;
  limit = Number(limit) || 10;
  const skip = (page - 1) * limit;

  let query = {
    taskId,
  };

  const { count, rows } = await CommentServices.findAndCountAll({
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
    buildResponse("S", statusCodes.OK, "Comments fetched successfully", {
      totalCount,
      totalPages,
      length,
      page,
      data,
    }),
  );
});

module.exports = {
  createComment,
  updateComment,
  deleteComment,
  fetchComments,
};
