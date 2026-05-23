class BaseService {
  constructor(model) {
    this.model = model;
  }

  async findByPk(query, options = {}) {
    return await this.model.findByPk(query, options);
  }

  async findOne(query) {
    return await this.model.findOne(query);
  }

  async findAll(query, options = {}) {
    return await this.model.findAll(query, options);
  }

  async findAndCountAll(query, options = {}) {
    return await this.model.findAndCountAll(query, options);
  }

  async create(query, options = {}) {
    return (await this.model.create(query, options)).toJSON();
  }

  async update(query, options = {}) {
    return await this.model.update(query, options);
  }

  async destroy(query, options = {}) {
    return await this.model.destroy(query, options);
  }

  async increment(fields, query) {
    return await this.model.increment(fields, query);
  }

  async decrement(fields, query) {
    return await this.model.decrement(fields, query);
  }
}

module.exports = BaseService;
