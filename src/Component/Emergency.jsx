import React from "react";
import { PhoneCall, Heart, Shield, Sparkles } from "lucide-react";

function Emergency() {
  const emergencyNumber = "+911234567890";

  const handleEmergencyCall = () => {
    window.location.href = `tel:${emergencyNumber}`;
  };

  const quotes = [
    "This too shall pass. You are safe now.",
    "You are stronger than the storm inside you.",
    "Breathe deeply. Every breath is a new beginning.",
    "Even the darkest night will end, and the sun will rise.",
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 md:ml-80 p-4 sm:p-6">

      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center text-center mt-10">

        <div className="bg-white/50 backdrop-blur-lg rounded-full p-5 shadow-xl">
          <Heart size={50} className="text-pink-500 animate-pulse" />
        </div>

        <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
          You Are Not Alone 💜
        </h1>

        <p className="mt-4 text-gray-600 max-w-xl text-base sm:text-lg">
          If you're feeling overwhelmed, take a moment. Support,
          hope, and help are always available.
        </p>
      </div>

      {/* Quotes Section */}
      <div className="relative z-10 mt-10 grid gap-5 max-w-4xl mx-auto">

        {quotes.map((quote, index) => (
          <div
            key={index}
            className="bg-white/60 backdrop-blur-lg border border-white rounded-3xl p-5 shadow-lg hover:scale-105 transition duration-300"
          >
            <p className="text-purple-800 text-center text-lg sm:text-xl font-medium">
              "{quote}"
            </p>
          </div>
        ))}
      </div>

      {/* Breathing Exercise */}
      <div className="relative z-10 mt-10 max-w-xl mx-auto">

        <div className="bg-white/60 backdrop-blur-lg rounded-3xl p-6 shadow-xl text-center">

          <Sparkles className="mx-auto text-blue-500 mb-3" size={35} />

          <h2 className="text-2xl font-bold text-gray-800">
            Quick Breathing Exercise
          </h2>

          <p className="mt-3 text-gray-600">
            Inhale for 4 seconds • Hold for 4 seconds •
            Exhale for 4 seconds
          </p>

          <div className="mt-6 flex justify-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 animate-ping opacity-70"></div>
          </div>
        </div>
      </div>

      {/* Safety Card */}
      <div className="relative z-10 mt-10 max-w-xl mx-auto">

        <div className="bg-white/60 backdrop-blur-lg rounded-3xl p-6 shadow-xl">

          <div className="flex items-center gap-3 mb-3">
            <Shield className="text-green-500" />
            <h2 className="font-bold text-xl">
              Remember
            </h2>
          </div>

          <p className="text-gray-600">
            Reach out to a trusted friend, family member,
            counselor, or professional if you need support.
            Asking for help is a sign of strength.
          </p>
        </div>
      </div>

      {/* Emergency SOS Button */}
      <button
        onClick={handleEmergencyCall}
        className="fixed bottom-6 right-6 z-50 bg-red-600 hover:bg-red-700 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 animate-bounce"
      >
        <PhoneCall size={22} />
        SOS Help
      </button>
    </div>
  );
}

export default Emergency;