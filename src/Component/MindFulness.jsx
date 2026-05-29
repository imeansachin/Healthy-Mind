import React from "react";
import { useNavigate } from "react-router-dom";

function MindFulness() {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Journal",
      img: "https://cdn.designbump.com/wp-content/uploads/2011/10/diary-website-layout-photoshop-tutorial-template-photoshop-templates-website-design-graphic-design-web-designer.jpg",
      action: () => navigate("/Journal"),
    },
    {
      title: "Breathing Guides",
      img: "https://positive.b-cdn.net/wp-content/uploads/2023/10/Chest-breathing-vs-Diaphragmatic-breathing-Diagram-467x416.png",
      action: () => navigate("/BreathingGuide"),
    },
    {
      title: "Meditation",
      img: "https://pics.craiyon.com/2023-09-19/b2cd6e078fbc4604a6d5e9339e758d3e.webp",
      action: () => navigate("/Meditation"),
    },
  ];

  return (
    <div className="min-h-screen w-full md:w-[78%] bg-gradient-to-br from-blue-50 to-teal-50 p-6 sm:p-10 md:ml-89 sm:mt-19 flex flex-col items-center">
      {/* Page Title */}
      <h1 className="text-3xl sm:text-6xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 animate-pulse mb-8 sm:mb-12 text-center">
        Mindfulness Activities
      </h1>

      {/* Cards Container */}
      <div className="grid  sm:grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden md:w-80 sm:w-160 sm:h-97 transform transition duration-500 hover:scale-105 hover:shadow-3xl cursor-pointer"
            onClick={card.action}
          >
            {/* Image */}
            <div className="h-40 sm:h-48 overflow-hidden">
              <img
                src={card.img}
                alt={card.title}
                className="w-full h-full object-cover hover:scale-110 transform transition duration-500"
              />
            </div>

            {/* Card Content */}
            <div className="p-4 sm:p-5 flex flex-col items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-blue-800 text-center">{card.title}</h2>
              <p className="text-gray-600 text-sm sm:text-base text-center">
                {card.title === "Journal" && "Reflect and write your thoughts daily."}
                {card.title === "Breathing Guides" && "Learn breathing techniques for calmness."}
                {card.title === "Meditation" && "Practice mindfulness and relaxation."}
              </p>
              <button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-purple-500 hover:to-pink-500 text-white font-semibold py-2 px-6 rounded-full w-full sm:w-auto transition duration-300 shadow-md hover:shadow-lg">
                Open
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MindFulness;  