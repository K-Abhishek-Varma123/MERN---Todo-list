const mongoose = require("mongoose");
//After type, Use UpperCase only.
const taskSchema = mongoose.Schema({
    title:{
        type: String,
        required:true,
    },
    completed :{
        type: Boolean,
        default: false,
    },
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "userDetails",
        required:true,
    }
});
const taskModel = mongoose.model("tasks",taskSchema);

module.exports = taskModel;