import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function BreathingGuide() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState("Inhale");
  const [seconds, setSeconds] = useState(4);

  const phases = [
    { name: "Inhale", duration: 4 },
    { name: "Hold", duration: 4 },
    { name: "Exhale", duration: 6 },
    { name: "Hold", duration: 2 },
  ];

  useEffect(() => {
    if (seconds > 0) {
      const timer = setTimeout(() => {
        setSeconds(seconds - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      const currentIndex = phases.findIndex((p) => p.name === phase);
      const nextIndex = (currentIndex + 1) % phases.length;
      setPhase(phases[nextIndex].name);
      setSeconds(phases[nextIndex].duration);
    }
  }, [seconds, phase]);

  const getCircleSize = () => {
    switch (phase) {
      case "Inhale":
        return "w-40 h-40 sm:w-52 sm:h-52";
      case "Hold":
        return "w-44 h-44 sm:w-60 sm:h-60";
      case "Exhale":
        return "w-36 h-36 sm:w-44 sm:h-44";
      default:
        return "w-40 h-40 sm:w-52 sm:h-52";
    }
  };

  return (
    <div className="flex flex-col items-center justify-start sm:justify-start sm:mt-27 min-h-screen w-full md:w-[78%] md:ml-89 bg-gradient-to-b from-blue-100 to-blue-300 p-4 sm:p-6 md:p-10">
      {/* Back Button */}
      <button
        className="flex items-center gap-2 mb-4 sm:mb-12 px-3 sm:px-4 py-2 bg-blue-500 text-white rounded-xl shadow hover:bg-blue-600 transition text-sm sm:text-base self-start"
        onClick={() => navigate("/MindFulness")}
      >
        <ArrowLeft size={16} />
        Back
      </button>

      {/* Title */}
      <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-blue-900 mb-6 sm:mb-10 text-center tracking-wide animate-pulse">
        🌬️ Breathing Guide 🌬️
      </h1>

      {/* Breathing Circle */}
      <div className="flex items-center justify-center mb-4 sm:mb-6">
        <div
          className={`rounded-full bg-blue-500 opacity-50 animate-pulse transition-all duration-1000 ${getCircleSize()}`}
        ></div>
      </div>

      {/* Phase and Timer */}
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 mb-2 animate-bounce">
          {phase}
        </h2>
        <p className="text-xl sm:text-2xl md:text-3xl font-mono text-blue-800 tracking-wider">
          ⏱ {seconds}s
        </p>
      </div>

      {/* Instructions */}
      <div className="mt-4 sm:mt-6 bg-white bg-opacity-25 p-4 sm:p-8 rounded-3xl shadow-lg max-w-full sm:max-w-lg text-center backdrop-blur-md">
        <p className="text-sm sm:text-lg md:text-xl font-semibold text-blue-900 mb-2 sm:mb-4">
          Follow the circle:{" "}
          <span className="text-green-500 font-bold">inhale</span>,{" "}
          <span className="text-yellow-500 font-bold">hold</span>,{" "}
          <span className="text-red-500 font-bold">exhale</span>, and{" "}
          <span className="text-purple-500 font-bold">hold</span>. Repeat to calm your mind.
        </p>
        <p className="text-xs sm:text-sm md:text-base text-blue-800 italic">
          🌿 Focus on your breath and release tension with each exhale. Your mind and body will feel refreshed. 🌿
        </p>
      </div>
    </div>
  );
}

export default BreathingGuide;
