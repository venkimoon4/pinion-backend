const { Accounts } = require("../models/index.js");
const BaseService = require("./base.service.js");

class AccountService extends BaseService {
  constructor() {
    super(Accounts);
  }
}

const AccountServices = new AccountService();
module.exports = AccountServices;
