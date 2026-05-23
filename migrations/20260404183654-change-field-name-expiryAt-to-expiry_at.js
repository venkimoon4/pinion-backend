"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.renameColumn("otps", "expiresAt", "expiry_at");
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.renameColumn("otps", "expiry_at", "expiresAt");
  },
};
