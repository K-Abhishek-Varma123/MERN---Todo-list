const express = require("express");
const authRouter = require("./routes/auth.route");
const taskRouter = require("./routes/task.route");
const cookieParser = require("cookie-parser");


const app = express();


app.use(express.json());
app.use(cookieParser());
// Don't forget to enable the cors while building with frontend;
app.use("/api/auth", authRouter);
app.use("/api/task",taskRouter);

module.exports = app;