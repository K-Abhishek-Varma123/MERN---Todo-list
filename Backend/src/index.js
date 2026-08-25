const express = require("express");
const authRouter = require("./routes/auth.route");
const taskRouter = require("./routes/task.route");
const cookieParser = require("cookie-parser");
const cors = require('cors');


const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))
app.use(express.json());
app.use(cookieParser());
// Don't forget to enable the cors while building with frontend;
app.use("/api/auth", authRouter);
app.use("/api/task",taskRouter);

module.exports = app;