const { DataTypes } = require("sequelize");
const db = require("../config/db");

const Tasks = db.define(
  "Tasks",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    taskName: {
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
    projectId: {
      type: DataTypes.UUID,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    projectName: {
      type: DataTypes.STRING,
      defaultValue: "",
    },
    moduleId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    accountId: {
      type: DataTypes.UUID,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    deadline: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM(
        "COMPLETED",
        "PENDING",
        "HOLD",
        "IN-REVIEW",
        "REJECTED",
      ),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    priority: {
      type: DataTypes.ENUM("LOW", "MED", "HIGH"),
      defaultValue: "MED",
    },
    assignees: {
      type: DataTypes.ARRAY(DataTypes.JSONB),
      defaultValue: [],
    },
    description: {
      type: DataTypes.STRING,
      defaultValue: "",
    },
    commentsCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    tableName: "tasks",
    freezeTableName: true,
    underscored: true,
    timestamps: true,
  },
);

module.exports = Tasks;
