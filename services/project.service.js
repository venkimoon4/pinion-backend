const { Projects } = require("../models/index.js");
const BaseService = require("./base.service.js");

class ProjectService extends BaseService {
  constructor() {
    super(Projects);
  }
}

const ProjectServices = new ProjectService();

module.exports = ProjectServices;
