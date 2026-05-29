import React from "react";

function Community() {
  const groups = [
    {
      name: "Mindfulness Club",
      members: 120,
      description: "Practice mindfulness and meditation together.",
    },
    {
      name: "Stress-Free Zone",
      members: 85,
      description: "Share tips and experiences for managing stress.",
    },
    {
      name: "Daily Motivation",
      members: 200,
      description: "Get inspired with daily positive thoughts.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8 pt-20">
      <h1 className="text-4xl font-bold text-center text-green-600 mb-8">
        Community Groups
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {groups.map((group, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-semibold mb-2">{group.name}</h2>

            <p className="text-gray-600 mb-4">
              {group.description}
            </p>

            <p className="text-sm text-gray-500 mb-4">
              👥 {group.members} Members
            </p>

            <button className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600">
              Join Group
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Community;