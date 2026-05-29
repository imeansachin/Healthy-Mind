import { Dumbbell, HeartPulse, HeartPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Workout() {
  const navigate = useNavigate();

  const workouts = [
    {
      title: "Morning Yoga Flow",
      desc: "Start your day with calm energy and focus. Perfect for flexibility and peace of mind.",
      duration: "15 mins",
      icon: <HeartPlus className="w-14 h-14 text-blue-700" />,
      route: "/Yoga",
    },
    {
      title: "Full Body Stretch",
      desc: "Loosen up your muscles, relieve stress, and improve posture with guided stretches.",
      duration: "10 mins",
      icon: <HeartPulse className="w-14 h-14 text-green-600" />,
      route: "/BodyStretch",
    },
    {
      title: "Mindful Cardio",
      desc: "Boost mood and stamina with gentle jogging or rhythmic dance cardio.",
      duration: "20 mins",
      icon: <Dumbbell className="w-14 h-14 text-pink-600" />,
      route: "/Cardio",
    },
  ];

  return (
    <div className="min-h-screen sm:mt-11 w-full bg-gradient-to-br from-blue-100 via-teal-100 to-green-100 flex flex-col items-center py-6 px-3 md:px-10 overflow-y-auto md:ml-48">
      
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-5xl font-extrabold text-blue-800 mb-3">
          🧘‍♀️ Workout & Fitness
        </h1>
        <p className="text-gray-700 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Stay active, build mindfulness, and improve your mental wellness — one session at a time.
        </p>
      </div>

      {/* Cards Section */}
      <div className="flex flex-col items-center w-full space-y-8">
        {workouts.map((workout, index) => (
          <motion.div
            key={index}
            onClick={() => navigate(workout.route)}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileTap={{ scale: 0.97 }}
            whileHover={{ scale: 1.03 }}
            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col items-center text-center cursor-pointer p-8 md:p-10 w-[90%] md:w-[70%]"
          >
            <div className="mb-5">{workout.icon}</div>
            <h2 className="text-2xl md:text-3xl font-semibold text-blue-800 mb-3">
              {workout.title}
            </h2>
            <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-5 max-w-xl">
              {workout.desc}
            </p>
            <span className="text-base md:text-lg font-medium text-teal-700 bg-teal-100 px-5 py-2 rounded-full">
              ⏱️ {workout.duration}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <p className="mt-12 text-gray-600 text-base md:text-lg italic text-center max-w-md">
        “Your body deserves care — move mindfully, breathe deeply 🌿”
      </p>
    </div>
  );
}

export default Workout;
