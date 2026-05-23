"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.renameColumn("otps", "identifier", "value");
    await queryInterface.addColumn("otps", "expiresAt", {
      type: Sequelize.DATE,
      allowNull: false,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.renameColumn("otps", "value", "identifier");
    await queryInterface.removeColumn("otps", "expiresAt");
  },
};
