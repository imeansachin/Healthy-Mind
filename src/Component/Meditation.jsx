import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function Meditation() {
  const navigate = useNavigate();

  const sessions = [
    {
      id: 1,
      title: "Mindful Breathing",
      duration: "5 minutes",
      steps: [
        "Sit comfortably with your back straight.",
        "Close your eyes and take a deep breath in through your nose.",
        "Hold your breath for 2-3 seconds.",
        "Exhale slowly through your mouth.",
        "Focus on your breathing and let go of distracting thoughts."
      ],
      description:
        "Mindful Breathing helps calm the mind, reduce stress, and improve focus. Repeat each breath slowly and mindfully.",
      img: "https://mindfulmindhacking.com/wp-content/uploads/2023/09/mindful-breathing-2.jpg",
    },
    {
      id: 2,
      title: "Body Scan",
      duration: "10 minutes",
      steps: [
        "Lie down comfortably on your back or sit in a chair.",
        "Close your eyes and take a few deep breaths.",
        "Focus on your toes, then slowly move your attention upwards to your feet, legs, abdomen, chest, arms, shoulders, neck, and head.",
        "Notice any tension or discomfort and breathe into those areas.",
        "Relax each part of your body as you scan."
      ],
      description:
        "Body Scan meditation increases body awareness and releases physical tension. Move your attention slowly from toes to head.",
      img: "https://creakyjoints.org/wp-content/uploads/2019/01/0119_Meditation-1024x683.jpg",
    },
    {
      id: 3,
      title: "Visualization",
      duration: "7 minutes",
      steps: [
        "Sit or lie down comfortably.",
        "Close your eyes and take deep breaths.",
        "Imagine a peaceful place such as a beach, forest, or mountain.",
        "Visualize the details: sounds, colors, smells, and sensations.",
        "Immerse yourself in this environment and feel calm and relaxed."
      ],
      description:
        "Visualization meditation helps reduce anxiety and enhance creativity by immersing yourself in a calming mental image.",
      img: "https://positive.b-cdn.net/wp-content/uploads/2022/02/Visualization-Meditation.jpeg",
    },
    {
      id: 4,
      title: "Loving-Kindness Meditation",
      duration: "8 minutes",
      steps: [
        "Sit comfortably and close your eyes.",
        "Take a few deep breaths and center yourself.",
        "Silently repeat phrases such as 'May I be happy, may I be healthy, may I be safe'.",
        "Extend these wishes to loved ones, acquaintances, and even people you have conflicts with.",
        "Focus on generating feelings of compassion and love."
      ],
      description:
        "Loving-Kindness meditation increases empathy, compassion, and emotional resilience. Practice sending positive wishes to yourself and others.",
      img: "https://kyaguide.com/wp-content/uploads/2024/01/what-is-loving-kindness-meditation-1536x878.png",
    },
    {
      id: 5,
      title: "Walking Meditation",
      duration: "10 minutes",
      steps: [
        "Find a quiet place where you can walk slowly.",
        "Stand still and take a few deep breaths to center yourself.",
        "Begin walking slowly, paying attention to each step.",
        "Notice how your feet lift and touch the ground.",
        "Synchronize your breathing with your steps and stay mindful of the present moment."
      ],
      description:
        "Walking Meditation combines movement with mindfulness. It enhances awareness, focus, and reduces mental fatigue.",
      img: "https://storage.googleapis.com/tc46storage/2020/10/ac013_0005_2020.jpg",
    },
  ];

  return (
    <div className="flex flex-col items-center sm:mt-27 sm:w-176 justify-start min-h-screen w-full md:w-[78%] bg-gradient-to-b from-blue-100 to-blue-300 p-4 sm:p-6 md:p-10 space-y-8 md:ml-89">
      {/* Back Button */}
      <button
        className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-500 text-white rounded-xl shadow hover:bg-blue-600 transition self-start mb-4 sm:mb-6 text-sm sm:text-base"
        onClick={() => navigate("/MindFulness")}
      >
        <ArrowLeft size={16} />
        Back
      </button>

      {/* Page Title */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 animate-pulse mb-6 sm:mb-12 text-center">
        Meditation Guide
      </h1>

      {/* Meditation Sessions */}
      {sessions.map((session) => (
        <div
          key={session.id}
          className="w-full max-w-3xl bg-white rounded-xl shadow p-4 sm:p-6 md:p-6 flex flex-col md:flex-row gap-4 sm:gap-6 "
        >
          <img
            src={session.img}
            alt={session.title}
            className="w-full md:w-1/3 h-48 sm:h-56 md:h-64 object-cover rounded-xl"
          />
          <div className="flex-1 flex flex-col gap-2 sm:gap-4">
            <h2 className="text-xl sm:text-2xl md:text-2xl font-bold">{session.title}</h2>
            <p className="text-gray-500 text-sm sm:text-base">{session.duration}</p>
            <p className="text-sm sm:text-base md:text-base">{session.description}</p>
            <h3 className="font-semibold text-sm sm:text-base mt-2">Steps:</h3>
            <ol className="list-decimal list-inside space-y-1 text-sm sm:text-base">
              {session.steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Meditation;
