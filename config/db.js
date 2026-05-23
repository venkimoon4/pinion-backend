const sequelize = require("sequelize");
const pg = require("pg");
const {
  DB_PORT,
  DB_HOST,
  DB_USER_NAME,
  DB_USER_PASSWORD,
  DB_NAME,
  DB_DIALECT,
} = require("./env");

const port = DB_PORT;
const host = DB_HOST;
const username = DB_USER_NAME;
const password = DB_USER_PASSWORD;
const dbname = DB_NAME;
const dialect = DB_DIALECT;

const client = new pg.Client({
  port,
  host,
  user: username,
  password,
  database: dialect,
});

const db = new sequelize.Sequelize(dbname, username, password, {
  port,
  host,
  dialect,
  logging: false,
});

(async () => {
  try {
    await client.connect();
    const query = await client.query(
      `SELECT 1 FROM pg_database WHERE datname='${dbname}'`,
    );
    if (query.rowCount === 0) {
      await client.query(`CREATE DATABASE "${dbname}"`);
      console.log(`Database Created Successfully ✅`);
    }
    await db.authenticate();
    await db.sync();
    console.log("Connected To Database Successfully 🐘");
  } catch (error) {
    throw error;
  } finally {
    await client.end();
  }
})();

module.exports = db;
