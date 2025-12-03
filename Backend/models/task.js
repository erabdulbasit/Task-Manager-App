const mongoose = require("mongoose");

// Define the structure of a Task object in the database
const TaskSchema = new mongoose.Schema({
  task: String,
  doneOrNot: { type: Boolean, default: false },
  // Note: We don't store 'editOrNot' or 'delete' in DB,
  // those are just for the UI state in React.
});

// Create the model
const TaskModel = mongoose.model("tasks", TaskSchema);
module.exports = TaskModel;
