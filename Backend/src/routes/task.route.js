const express = require("express");
const taskController = require("../controller/task.controller");
const router = express.Router();
const middleware = require("../middleware/authuser.middleware");

router.post("/createtask", middleware.authUser , taskController.createTask);
router.get("/gettask", middleware.authUser , taskController.getTask);

router.patch("/update/:taskId",middleware.authUser,taskController.updateTask);
router.delete("/delete/:taskId", middleware.authUser, taskController.deleteTask);

module.exports = router;