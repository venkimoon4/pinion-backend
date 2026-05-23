const { Organizations } = require("../models/index.js");
const BaseService = require("./base.service.js");

class OrganizationService extends BaseService {
  constructor() {
    super(Organizations);
  }
}

const OrganizationServices = new OrganizationService();
module.exports = OrganizationServices;
