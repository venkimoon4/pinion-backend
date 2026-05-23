const express = require("express");
const app = express();
const db = require("./config/db.js");
const cors = require("cors");
const morgan = require("morgan");
const { PORT, MODE } = require("./config/env");
const { globalErrorHandler } = require("./utils/constants.js");
const accountRouter = require("./routes/account.route.js");
const verificationRouter = require("./routes/verification.route.js");
const organizationRouter = require("./routes/organization.route.js");
const projectRouter = require("./routes/project.route.js");
const moduleRouter = require("./routes/module.route.js");
const taskRouter = require("./routes/task.route.js");
const commentRouter = require("./routes/comment.route.js");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.use("/api/accounts", accountRouter);
app.use("/api/verifications", verificationRouter);
app.use("/api/organizations", organizationRouter);
app.use("/api/projects", projectRouter);
app.use("/api/modules", moduleRouter);
app.use("/api/tasks", taskRouter);
app.use("/api/comments", commentRouter);

app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`Environment is in ${MODE} 🏗️`);
  console.log(`Server listening to Port 🖥 : ${PORT} 🌐`);
});
