import React from "react";
import { useState, useEffect } from "react";
import UpperContainer from "./UpperContainer";
import TaskContainer from "./TaskContainer";
import axios from "axios";
import { toast } from "react-toastify";

const AppContainer = () => {
  const [taskArray, setTaskArray] = useState([]);
  const [inputTask, setInputTask] = useState("");
  const [updateId, setUpdateId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  //show the task array
  useEffect(() => {
    axios
      .get("http://localhost:5000/get")
      .then((result) => {
        setTaskArray(result.data);
      })
      .catch((err) => console.log("some error in fetching the task data"));
  }, []);

  const addOrUpdateTask = (task) => {
    if (updateId) {
      axios
        .put(`http://localhost:5000/update/${updateId}`, { task: task })
        .then((result) => {
          // console.log("updated result ", result.data);
          setTaskArray((prev) =>
            prev.map((item) => (item._id === updateId ? result.data : item))
          );
          setUpdateId(null);
          toast.info("Task updated successfully!");
        })
        .catch((err) => console.log("some error in updatint ", err));
    } else {
      //Adding new Task
      axios
        .post("http://localhost:5000/add", { task: task })
        .then((result) => {
          // console.log("result ", result)
          setTaskArray((prev) => [...prev, result.data]);
        })
        .catch((err) => console.log("some error in adding task", err));
      setUpdateId(null);
      toast.success("Task Added Successfully..");
    }
  };

  const setTaskToEdit = (id, text) => {
    console.log("edit button pressed");
    setUpdateId(id); // Remember the ID
    console.log("this is inputTask ", inputTask);
    // setUpdateTask(inputTask); // Fill the input box with the task text
    setInputTask(text);
  };

  const deleteTask = async (taskId) => {
    axios
      .delete(`http://localhost:5000/delete/${taskId}`)
      .then((result) => {
        console.log("Task deleted is ", result);
        setTaskArray(taskArray.filter((task) => task._id != taskId));
        toast.error("Task Deleted successfully...");
      })
      .catch((err) => console.log("some error in deleting the task", err));
  };

  const toggleDone = async (id, currentStatus) => {
    axios
      .put(`http://localhost:5000/update/${id}`, { doneOrNot: !currentStatus })
      .then((result) => {
        setTaskArray((prev) =>
          prev.map((item) => (item._id === id ? result.data : item))
        );
        // Optional: Show different message based on status
        if (result.data.doneOrNot) {
          toast.success("Task completed! Great job!");
        } else {
          toast.warning("Task marked as undone.");
        }
      })
      .catch((err) => console.log("some error in toggleDone", err));
  };

  const filterArray = taskArray.filter((item) =>
    item.task.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className=" bg-gray-800 rounded-xl shadow-2xl w-3xl max-w-4xl ">
      <UpperContainer
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        addOrUpdateTask={addOrUpdateTask}
        inputTask={inputTask}
        setInputTask={setInputTask}
      />
      <TaskContainer
        toggleDone={toggleDone}
        taskArray={filterArray}
        deleteTask={deleteTask}
        setTaskToEdit={setTaskToEdit}
      />
    </div>
  );
};

export default AppContainer;
