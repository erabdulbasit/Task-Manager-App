const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const TaskModel = require("./models/task");
const PORT = 5000;
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json()); // Allows express to read JSON data sent from React

// --- DATABASE CONNECTION ---
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

//Api Routes

//to get task array data
app.get("/get", async (req, res) => {
  try {
    const data = await TaskModel.find({});
    res.json(data);
  } catch (error) {
    console.log(error);
  }
});

//to add task to array
app.post("/add", async (req, res) => {
  try {
    //create saves the object and return that object
    const result = await TaskModel.create(req.body);
    res.json(result);
  } catch (error) {
    console.log("some error in storing task to db ", error);
  }
});

//to delete the task
app.delete("/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const taskDeleted = await TaskModel.findByIdAndDelete(id);
    res.status(200).json({ message: "task deleted successfully" });
  } catch (error) {
    console.log(err);
    res.status(500).json(err);
  }
});

//update or edit
app.put("/update/:id", async (req, res) => {
  const { id } = req.params;
  // const { task } = req.body;
  try {
    const updatedTask = await TaskModel.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json(error);
  }
});

app.listen(PORT, () => {
  console.log(`server is listening on ${PORT}`);
});
