const { DataTypes } = require("sequelize");
const db = require("../config/db");

const Projects = db.define(
  "Projects",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    entityName: {
      type: DataTypes.STRING,
      defaultValue: "",
    },
    projectName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    organizationId: {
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
    modulesCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    tasksCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    completedTasksCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.ENUM("ACTIVE", "COMPLETED", "HOLD", "ARCHIVED"),
      defaultValue: "ACTIVE",
    },
    description: {
      type: DataTypes.STRING,
      defaultValue: "",
    },
  },
  {
    tableName: "projects",
    freezeTableName: true,
    underscored: true,
    timestamps: true,
  },
);

module.exports = Projects;
