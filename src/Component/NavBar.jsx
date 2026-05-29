import React, { useState } from "react";
import { Brain, Menu, X, ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Profile", path: "/" },
    { label: "Healthy Talk", path: "/AiChatbot" },
    { label: "Book Appointment", path: "/BookAppoint" },
    { label: "Diet", path: "/Diet" },
    { label: "MindFulness", path: "/MindFulness" },
    { label: "Workout", path: "/Workout" },
    { label: "Community", path: "/Community" },
  ];

  const handleNavigate = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 w-full bg-white shadow-lg flex justify-between items-center px-4 py-4 z-50">
        <div className="flex items-center gap-2 text-blue-800 font-bold text-lg">
          <Brain className="h-6 w-6" />
          Healthy Mind
        </div>

        <button
          onClick={() => setMenuOpen(true)}
          className="p-2 rounded-lg hover:bg-gray-100"
        >
          <Menu className="h-7 w-7 text-blue-800" />
        </button>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex bg-white w-[24%] flex-col gap-6 items-start justify-start p-6 fixed h-full shadow-md">
        <h1 className="text-blue-800 font-bold flex items-center gap-2 text-2xl">
          <Brain className="h-8 w-8" />
          Healthy Mind
        </h1>

        <div className="flex flex-col gap-4 w-full mt-5">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <button
                key={item.path}
                onClick={() => handleNavigate(item.path)}
                className={`py-3 text-lg font-semibold rounded-xl w-full transition ${
                  isActive
                    ? "bg-blue-900 text-white"
                    : "bg-blue-700 hover:bg-blue-800 text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <button
            onClick={() => handleNavigate("/Emergency")}
            className="py-3 text-lg font-bold rounded-xl w-full bg-red-500 hover:bg-red-600 text-white"
          >
            🚨 Emergency
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 left-0 h-full w-[85%] max-w-sm bg-white z-50 shadow-2xl p-6"
            >
              {/* Back Button */}
              <div className="flex items-center gap-4 mb-8">
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 rounded-full bg-blue-100 hover:bg-blue-200 transition"
                >
                  <ArrowLeft className="h-6 w-6 text-blue-800" />
                </button>

                <h1 className="text-xl font-bold text-blue-800 flex items-center gap-2">
                  <Brain className="h-6 w-6" />
                  Healthy Mind
                </h1>
              </div>

              {/* Navigation Items */}
              <div className="flex flex-col gap-4">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;

                  return (
                    <button
                      key={item.path}
                      onClick={() => handleNavigate(item.path)}
                      className={`py-3 text-lg font-semibold rounded-xl transition ${
                        isActive
                          ? "bg-blue-900 text-white"
                          : "bg-blue-700 hover:bg-blue-800 text-white"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}

                <button
                  onClick={() => handleNavigate("/Emergency")}
                  className="py-3 text-lg font-bold rounded-xl bg-red-500 hover:bg-red-600 text-white"
                >
                  🚨 Emergency
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default NavBar;