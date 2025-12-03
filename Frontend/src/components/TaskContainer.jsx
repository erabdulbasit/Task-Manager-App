import React from "react";

const TaskContainer = ({
  taskArray,
  deleteTask,
  setTaskToEdit,
  toggleDone,
}) => {
  return (
    <div className="p-3 min-h-0 max-h-[330px] overflow-y-auto custom-scrollbar pr-2">
      <div className="space-y-2">
        {Array.isArray(taskArray) &&
          taskArray.map((task, index) => {
            //console.log("task id is ", task._id);
            return (
              <div
                key={index}
                className={`${
                  task.doneOrNot ? "bg-gray-950" : "bg-gray-900"
                } border border-gray-700 rounded-lg p-4 hover:border-gray-600 transition-all duration-200 flex items-center justify-between gap-4`}
              >
                <h3
                  className={`${
                    task.doneOrNot
                      ? "text-gray-200 opacity-50 line-through"
                      : "text-gray-200"
                  } text-lg flex-1`}
                >
                  {task.task}
                </h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleDone(task._id, task.doneOrNot)}
                    className="w-10 h-10 flex items-center justify-center bg-green-600 hover:bg-green-700 rounded-lg transition-colors duration-200 text-xl"
                    title="Complete"
                  >
                    ✅
                  </button>
                  <button
                    onClick={() => setTaskToEdit(task._id, task.task)}
                    className="w-10 h-10 flex items-center justify-center bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors duration-200 text-xl"
                    title="Edit"
                  >
                    ✏️
                  </button>
                  <button
                    className="w-10 h-10 flex items-center justify-center bg-red-600 hover:bg-red-700 rounded-lg transition-colors duration-200 text-xl"
                    title="Delete"
                    onClick={() => deleteTask(task._id)}
                  >
                    ❌
                  </button>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default TaskContainer;
