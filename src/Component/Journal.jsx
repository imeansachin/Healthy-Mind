import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2 } from "lucide-react";

function Journal() {
  const [value, setValue] = useState("");
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  const handleInput = (e) => setValue(e.target.value);

  const handleAddItem = () => {
    if (value.trim() === "") return;
    if (tasks.includes(value)) {
      setValue("");
      return;
    }
    setTasks([...tasks, value]);
    setValue("");
  };

  const handleDelete = (taskToDelete) => {
    setTasks(tasks.filter((item) => item !== taskToDelete));
  };

  const handleClearAll = () => setTasks([]);

  return (
    <div className="p-4 sm:p-6 sm:mt-28 md:p-8 lg:p-12 bg-blue-50 min-h-screen w-full md:w-[78%] md:ml-89">
      {/* Back Button */}
      <button
        className="flex items-center gap-2 mb-4 sm:mb-6 px-3 sm:px-4 py-2 bg-blue-500 text-white rounded-xl shadow hover:bg-blue-600 transition text-sm sm:text-base"
        onClick={() => navigate("/MindFulness")}
      >
        <ArrowLeft size={18} />
        Back
      </button>

      {/* Page Title */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 animate-pulse mb-8 sm:mb-12 text-center">
        Journal
      </h1>

      {/* Main Card */}
      <div className="bg-white shadow-lg rounded-2xl p-4 sm:p-6 md:p-6 max-w-full sm:max-w-3xl mx-auto flex flex-col gap-4">
        {/* Input Section */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4 sm:mb-6">
          <input
            type="text"
            placeholder="Enter Task"
            value={value}
            onChange={handleInput}
            className="flex-1 p-3 text-sm sm:text-base border-2 border-blue-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleAddItem}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl shadow text-sm sm:text-base transition"
          >
            Add Task
          </button>
        </div>

        {/* Task List */}
        <ul className="flex flex-col gap-3 sm:gap-4 max-h-80 sm:max-h-96 overflow-y-auto pr-2">
          {tasks.map((task, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-blue-100 p-2 sm:p-3 rounded-xl shadow-sm hover:bg-blue-200 transition text-sm sm:text-base"
            >
              <span className="text-blue-900">{task}</span>
              <button
                onClick={() => handleDelete(task)}
                className="text-red-500 hover:text-red-700 p-1 rounded-full transition"
              >
                <Trash2 size={16} />
              </button>
            </li>
          ))}
        </ul>

        {/* Clear All Button */}
        {tasks.length > 0 && (
          <button
            onClick={handleClearAll}
            className="mt-4 sm:mt-6 bg-red-500 hover:bg-red-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl shadow text-sm sm:text-base transition self-center"
          >
            Clear All
          </button>
        )}
      </div>
    </div>
  );
}

export default Journal;
