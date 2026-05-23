const { DataTypes, Sequelize } = require("sequelize");
const db = require("../config/db");

const Organizations = db.define(
  "Organization",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    entityName: {
      type: DataTypes.STRING,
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
    projectsCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    tableName: "organizations",
    freezeTableName: true,
    underscored: true,
    timestamps: true,
  },
);

module.exports = Organizations;
