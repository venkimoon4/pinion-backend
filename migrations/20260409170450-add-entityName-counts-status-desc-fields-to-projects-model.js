"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("projects", "entity_name", {
      type: Sequelize.DataTypes.STRING,
      defaultValue: "",
    });
    await queryInterface.addColumn("projects", "modules_count", {
      type: Sequelize.DataTypes.INTEGER,
      defaultValue: 0,
    });
    await queryInterface.addColumn("projects", "tasks_count", {
      type: Sequelize.DataTypes.INTEGER,
      defaultValue: 0,
    });
    await queryInterface.addColumn("projects", "completed_tasks_count", {
      type: Sequelize.DataTypes.INTEGER,
      defaultValue: 0,
    });
    await queryInterface.addColumn("projects", "pending_tasks_count", {
      type: Sequelize.DataTypes.INTEGER,
      defaultValue: 0,
    });
    await queryInterface.addColumn("projects", "hold_tasks_count", {
      type: Sequelize.DataTypes.INTEGER,
      defaultValue: 0,
    });
    await queryInterface.addColumn("projects", "in_review_tasks_count", {
      type: Sequelize.DataTypes.INTEGER,
      defaultValue: 0,
    });
    await queryInterface.addColumn("projects", "rejected_tasks_count", {
      type: Sequelize.DataTypes.INTEGER,
      defaultValue: 0,
    });
    await queryInterface.addColumn("projects", "status", {
      type: Sequelize.DataTypes.ENUM("ACTIVE", "COMPLETED", "HOLD", "ARCHIVED"),
      defaultValue: "ACTIVE",
    });
    await queryInterface.addColumn("projects", "description", {
      type: Sequelize.DataTypes.STRING,
      defaultValue: "",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("projects", "entity_name");
    await queryInterface.removeColumn("projects", "modules_count");
    await queryInterface.removeColumn("projects", "tasks_count");
    await queryInterface.removeColumn("projects", "completed_tasks_count");
    await queryInterface.removeColumn("projects", "pending_tasks_count");
    await queryInterface.removeColumn("projects", "hold_tasks_count");
    await queryInterface.removeColumn("projects", "in_review_tasks_count");
    await queryInterface.removeColumn("projects", "rejected_tasks_count");
    await queryInterface.removeColumn("projects", "status");
    await queryInterface.removeColumn("projects", "description");
  },
};
