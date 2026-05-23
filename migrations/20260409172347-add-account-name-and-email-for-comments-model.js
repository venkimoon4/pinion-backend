"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("comments", "name", {
      type: Sequelize.DataTypes.STRING,
      defaultValue: "",
    });
    await queryInterface.addColumn("comments", "email", {
      type: Sequelize.DataTypes.STRING,
      defaultValue: "",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("comments", "name");
    await queryInterface.removeColumn("comments", "email");
  },
};
