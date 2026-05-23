const { DataTypes } = require("sequelize");
const db = require("../config/db");

const Modules = db.define(
  "Modules",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    moduleName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    organizationId: {
      type: DataTypes.UUID,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    projectId: {
      type: DataTypes.UUID,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    accountId: {
      type: DataTypes.UUID,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    tasksCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    completedTasksCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    description: {
      type: DataTypes.STRING,
      defaultValue: "",
    },
  },
  {
    tableName: "modules",
    freezeTableName: true,
    underscored: true,
    timestamps: true,
  },
);

module.exports = Modules;
