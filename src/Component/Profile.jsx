import React from "react";
import { User } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuth");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    navigate("/login");
    window.location.reload();
  };

  // Predefined user info
  const userName = "Sachin";
  const userEmail = "sachinpvt95@hmail.com";
  const userAge = 18;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-400 to-purple-600 p-6 md:ml-89">
      {/* Profile Card */}
      <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 flex flex-col items-center w-full max-w-md">
        {/* Avatar */}
        <div className="w-32 h-32 mb-6 rounded-full p-1 bg-gradient-to-tr from-blue-400 to-purple-500 shadow-lg flex items-center justify-center">
          <div className="w-full h-full rounded-full bg-blue-200 flex items-center justify-center text-white text-5xl border-4 border-white shadow-md">
            <User size={60} />
          </div>
        </div>

        {/* User Info */}
        <h1 className="text-3xl font-extrabold text-blue-900 mb-1">{userName}</h1>
        <p className="text-blue-900 mb-1">Email: {userEmail}</p>
        <p className="text-blue-900 mb-4">Age: {userAge}</p>

        {/* Motivational Quote */}
        <p className="text-pink-700 italic text-center mb-6 px-4">
          "Your mental health is a priority. Every small step counts 💙"
        </p>

        {/* Emergency Button */}
        <button
          onClick={() => window.location.href = "tel:+911234567890"}
          className="w-full mb-4 py-3 bg-red-500 rounded-xl font-semibold hover:bg-red-600 shadow-lg transition-all text-white"
        >
          🚨 Emergency Call
        </button>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full py-3 bg-white bg-opacity-20 rounded-xl font-semibold hover:bg-opacity-30 transition-all text-white shadow-lg"
        >
          🚪 Logout
        </button>
      </div>

      {/* Footer Note */}
      <p className="mt-6 text-white/70 text-center px-6 text-sm">
        Stay calm, breathe deeply, and take care of your mental health 🌿
      </p>
    </div>
  );
}

export default Profile;
