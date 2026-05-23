const BaseService = require("./base.service");
const Modules = require("../models/modules.js");

class ModuleService extends BaseService {
  constructor() {
    super(Modules);
  }
}

const ModuleServices = new ModuleService();
module.exports = ModuleServices;
