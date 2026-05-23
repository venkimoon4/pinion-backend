const {
  DB_USER_NAME,
  DB_USER_PASSWORD,
  DB_NAME,
  DB_HOST,
  DB_PORT,
  DB_DIALECT,
} = require("./env");

module.exports = {
  development: {
    username: DB_USER_NAME,
    password: DB_USER_PASSWORD,
    database: DB_NAME,
    host: DB_HOST,
    port: DB_PORT,
    dialect: DB_DIALECT,
  },
  production: {},
};
