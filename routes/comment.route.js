const express = require("express");
const {
  createComment,
  updateComment,
  deleteComment,
  fetchComments,
} = require("../controllers/comment.controller");
const {
  authenticateToken,
} = require("../middlewares/authentication.middleware");

const router = express.Router();

router.post("/v1/create-comment", authenticateToken, createComment);

router.put("/v1/update-comment", authenticateToken, updateComment);

router.delete("/v1/delete-comment", authenticateToken, deleteComment);

router.get("/v1/fetch-comments/:taskId", authenticateToken, fetchComments);

module.exports = router;
