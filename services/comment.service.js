const { Comments } = require("../models/index.js");
const BaseService = require("./base.service.js");

class CommentService extends BaseService {
  constructor() {
    super(Comments);
  }
}

const CommentServices = new CommentService();
module.exports = CommentServices;
