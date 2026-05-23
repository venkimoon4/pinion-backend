const { Tasks } = require("../models/index.js");
const BaseService = require("./base.service.js");

class TaskService extends BaseService {
  constructor() {
    super(Tasks);
  }
}

const TaskServices = new TaskService();
module.exports = TaskServices;
