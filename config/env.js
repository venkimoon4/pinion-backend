const dotenv = require("dotenv");

const mode = "dev";

if (mode === "production") {
  dotenv.config();
} else {
  dotenv.config({ path: `.env.${mode}` });
}

module.exports = {
  MODE: mode.toUpperCase(),

  PORT: process.env.PORT,

  DB_PORT: process.env.DB_PORT,
  DB_HOST: process.env.DB_HOST,
  DB_USER_NAME: process.env.DB_USER_NAME,
  DB_USER_PASSWORD: process.env.DB_USER_PASSWORD,
  DB_NAME: process.env.DB_NAME,
  DB_DIALECT: process.env.DB_DIALECT,

  BREVO_API_KEY: process.env.BREVO_API_KEY,
};
