const { OTPs } = require("../models/index.js");
const BaseService = require("./base.service.js");

class OTPService extends BaseService {
  constructor() {
    super(OTPs);
  }
}

const OTPServices = new OTPService();
module.exports = OTPServices;
