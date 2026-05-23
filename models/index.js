const Accounts = require("./accounts");
const Organizations = require("./organizations");
const Projects = require("./projects");
const Tasks = require("./tasks");
const Comments = require("./comments");
const OTPs = require("./otps.js");
const Modules = require("./modules.js");

Accounts.hasMany(Organizations, {
  foreignKey: "accountId",
  as: "organizations",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Organizations.belongsTo(Accounts, {
  foreignKey: "accountId",
  as: "account",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Organizations.hasMany(Projects, {
  foreignKey: "organizationId",
  as: "projects",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Projects.belongsTo(Organizations, {
  foreignKey: "organizationId",
  as: "organization",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Projects.hasMany(Modules, {
  foreignKey: "projectId",
  as: "modules",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Modules.belongsTo(Projects, {
  foreignKey: "projectId",
  as: "project",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Modules.hasMany(Tasks, {
  foreignKey: "moduleId",
  as: "tasks",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Tasks.belongsTo(Modules, {
  foreignKey: "moduleId",
  as: "module",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Tasks.hasMany(Comments, {
  foreignKey: "taskId",
  as: "comments",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Comments.belongsTo(Tasks, {
  foreignKey: "taskId",
  as: "task",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

module.exports = {
  Accounts,
  Organizations,
  Projects,
  Modules,
  Tasks,
  Comments,
  OTPs,
};
