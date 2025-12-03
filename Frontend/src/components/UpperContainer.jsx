import React from "react";
import { useState } from "react";

const UpperContainer = ({
  addOrUpdateTask,
  inputTask,
  setInputTask,
  searchTerm,
  setSearchTerm,
}) => {
  return (
    <div className="bg-gray-900 p-8 rounded-t-xl border-b border-gray-700">
      <h1 className="text-3xl font-bold text-white mb-6 text-center tracking-tight">
        Task Manager
      </h1>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
        <div className="flex gap-0 w-full sm:w-auto">
          <input
            name="task"
            value={inputTask}
            onChange={(e) => setInputTask(e.target.value)}
            type="text"
            placeholder="Add new task..."
            className="flex-1 mr-0 sm:w-64 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
          />
          <button
            onClick={() => {
              addOrUpdateTask(inputTask);
              setInputTask("");
            }}
            className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-800 shadow-lg  rounded-r-lg transition-all duration-200 text-white text-xl"
          >
            ➕
          </button>
        </div>
        <div className="flex gap-0 w-full sm:w-auto relative">
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            type="text"
            placeholder="Search tasks..."
            className="flex-1 sm:w-64 pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
          />
          <button className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-800 shadow-lg  rounded-r-lg transition-all duration-200 text-white text-xl">
            🔍
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpperContainer;
