"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("modules", "tasks_count", {
      type: Sequelize.DataTypes.INTEGER,
      defaultValue: 0,
    });
    await queryInterface.addColumn("modules", "completed_tasks_count", {
      type: Sequelize.DataTypes.INTEGER,
      defaultValue: 0,
    });
    await queryInterface.addColumn("modules", "pending_tasks_count", {
      type: Sequelize.DataTypes.INTEGER,
      defaultValue: 0,
    });
    await queryInterface.addColumn("modules", "hold_tasks_count", {
      type: Sequelize.DataTypes.INTEGER,
      defaultValue: 0,
    });
    await queryInterface.addColumn("modules", "in_review_tasks_count", {
      type: Sequelize.DataTypes.INTEGER,
      defaultValue: 0,
    });
    await queryInterface.addColumn("modules", "rejected_tasks_count", {
      type: Sequelize.DataTypes.INTEGER,
      defaultValue: 0,
    });
    await queryInterface.addColumn("modules", "description", {
      type: Sequelize.DataTypes.STRING,
      defaultValue: "",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("modules", "tasks_count");
    await queryInterface.removeColumn("modules", "completed_tasks_count");
    await queryInterface.removeColumn("modules", "pending_tasks_count");
    await queryInterface.removeColumn("modules", "hold_tasks_count");
    await queryInterface.removeColumn("modules", "in_review_tasks_count");
    await queryInterface.removeColumn("modules", "rejected_tasks_count");
    await queryInterface.removeColumn("modules", "description");
  },
};
