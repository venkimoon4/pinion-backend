const { DataTypes } = require("sequelize");
const db = require("../config/db");

const Accounts = db.define(
  "Accounts",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    providerId: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: true,
      },
      unique: {
        msg: "Provider id must be unique",
        name: "account_unique_provider_id",
      },
    },
    accountId: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: true,
      },
      unique: {
        msg: "Account id must be unique",
        name: "account_unique_account_id",
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: true,
      },
    },
    fullName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: true,
      },
    },
  },
  {
    tableName: "accounts",
    freezeTableName: true,
    underscored: true,
    timestamps: true,
  },
);

module.exports = Accounts;
