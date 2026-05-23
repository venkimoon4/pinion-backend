"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("tasks", "project_name", {
      type: Sequelize.DataTypes.STRING,
      defaultValue: "",
    });

    await queryInterface.addColumn("tasks", "priority", {
      type: Sequelize.DataTypes.ENUM("LOW", "MED", "HIGH"),
      defaultValue: "MED",
    });

    await queryInterface.removeColumn("tasks", "assignees");

    await queryInterface.addColumn("tasks", "assignees", {
      type: Sequelize.DataTypes.ARRAY(Sequelize.DataTypes.JSONB),
      defaultValue: [],
    });

    await queryInterface.addColumn("tasks", "description", {
      type: Sequelize.DataTypes.STRING,
      defaultValue: "",
    });
    await queryInterface.addColumn("tasks", "comments_count", {
      type: Sequelize.DataTypes.INTEGER,
      defaultValue: 0,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("tasks", "project_name");
    await queryInterface.removeColumn("tasks", "priority");
    await queryInterface.removeColumn("tasks", "assignees");

    await queryInterface.addColumn("tasks", "assignees", {
      type: Sequelize.DataTypes.ARRAY(Sequelize.DataTypes.STRING),
      defaultValue: [],
    });

    await queryInterface.removeColumn("tasks", "description");
    await queryInterface.removeColumn("tasks", "comments_count");
  },
};
