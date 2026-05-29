import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Brain } from "lucide-react";

function Login({ setIsAuth }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle login
  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, age } = formData;

    // Validation
    if (!name || !email || !age) {
      alert("Please fill all fields");
      return;
    }

    // Get existing user
    const storedUser = JSON.parse(localStorage.getItem("user"));

    // If user exists and email matches → login
    if (storedUser && storedUser.email === email) {
      alert("Welcome back!");
    } else {
      // New user → register
      localStorage.setItem("user", JSON.stringify(formData));
      alert("Account created successfully!");
    }

    // Set authentication
    setIsAuth(true);

    // Redirect
    navigate("/dashboard");
  };

  return (
    <div className="h-screen w-screen flex justify-center items-center bg-gradient-to-br from-blue-400 to-purple-600">
      <div className="flex flex-col items-center bg-white rounded-3xl shadow-2xl p-8 sm:p-10 w-full max-w-sm mx-4">
        
        {/* Logo */}
        <div className="bg-gradient-to-r from-red-400 to-red-600 p-4 rounded-full mb-6 shadow-lg">
          <Brain className="text-white h-10 w-10" />
        </div>

        {/* Title */}
        <h1 className="text-3xl font-extrabold text-gray-800 text-center mb-2">
          Welcome To Healthy Mind
        </h1>

        <p className="text-gray-500 text-center mb-6">
          Please sign in to continue your wellness journey 🌿
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col w-full gap-4">
          
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="number"
            name="age"
            placeholder="Your Age"
            value={formData.age}
            onChange={handleChange}
            className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            className="mt-2 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:scale-105 transition-transform duration-200"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <p className="text-gray-400 text-sm mt-6 text-center">
          Your journey to peace of mind starts here 💫
        </p>
      </div>
    </div>
  );
}

export default Login;