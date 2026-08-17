const userModel = require("../models/model.user");
const taskModel = require("../models/model.task");
const jwt = require("jsonwebtoken");

//create task for a user based on their login user id.
async function createTask(req,res)
{
    const {title,completed} = req.body;

    const newtask = await taskModel.create({
        title,
        completed,
        user: req.user.id,
    })

    res.status(201).json({
        message: "Task Created successfully",
        task: {
            title,
            completed,
            user:newtask.user,
        }
    });
}
async function getTask(req,res)
{
    const userId = req.user.id;
    const tasks = await taskModel.find({
        user:userId
    }).select("title completed")

    res.status(200).json({
        message: "Taks fetched successfully",
        tasks: tasks,
    })
}
async function updateTask(req,res)
{
    const userId = req.user.id;
    //from dynamic link we get id.
    const taskId = req.params.taskId;
    const {title , completed} = req.body;
    const updatedTask = await taskModel.findOneAndUpdate(
        {
            _id: taskId,
            user: userId
        },
        {
            title,
            completed
        },
        {
            new:true
        }
    )
    if(!updatedTask)
    {
        return res.status(404).json({
            message: "Task Not Found"
        })
    }
    res.status(200).json({
        message: "Updated successfully",
        updatedTask:{
            title: title,
            completed: completed
        }
    });
}
async function deleteTask(req,res)
{
    const userId = req.user.id;
    const taskId = req.params.taskId;

    const userDelete = await taskModel.findOneAndDelete(
        {
            _id: taskId,
            user: userId
        }
    )
    if(!userDelete)
    {
        return res.status(404).json({
            message: "Task not found"
        });
    }
    res.status(200).json({
        message: "Deleted task successfully"
    });
}

module.exports = { createTask, getTask, updateTask, deleteTask };