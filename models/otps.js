const { DataTypes } = require("sequelize");
const db = require("../config/db");

const OTPs = db.define(
  "OTPs",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    value: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    type: {
      type: DataTypes.ENUM("EMAIL", "MOBILE"),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    otp: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    expiredAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    tableName: "otps",
    freezeTableName: true,
    underscored: true,
    timestamps: true,
  },
);

module.exports = OTPs;
