import { Clock, Heart, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { SquareArrowLeft } from 'lucide-react';

function BodyStretch() {
  const navigate = useNavigate();
  const stretchSteps = [
    {
      step: 1,
      title: "Standing Forward Bend",
      desc: "Stretch your hamstrings and lower back, hold for 30 seconds.",
      img: "https://cdn.drweil.com/wp-content/uploads/2016/12/health-wellness_balanced-living_exercise-fitness_standing-forward-bend-pose_2716x1811_000080508883.jpg",
    },
    {
      step: 2,
      title: "Side Stretch",
      desc: "Stretch your obliques and arms, hold each side for 20 seconds.",
      img: "https://www.focusfitness.net/stock-photos/wp-content/uploads/edd/2017/05/Fitness-Man-Doing-Standing-Side-Stretch-Outdoors.jpg",
    },
    {
      step: 3,
      title: "Seated Hamstring Stretch",
      desc: "Sit and reach for your toes, hold for 30 seconds.",
      img: "https://www.summitortho.com/wp-content/uploads/2017/07/HAMSTRING_3616_web-895x597.jpg",
    },
    {
      step: 4,
      title: "Child’s Pose Stretch",
      desc: "Relax your spine and shoulders for 1 min.",
      img: "https://escapehaven.com/wp-content/uploads/2014/09/Childs_pose_Balasana-2.jpg",
    },
  ];

  const benefits = [
    "Increases flexibility",
    "Relieves muscle tension",
    "Boosts circulation",
    "Improves posture and mobility",
  ];

  return (
    <div className="min-h-screen w-full sm:mt-11 md:w-[78%] bg-gradient-to-br from-green-50 to-blue-50 p-6 sm:p-10 md:ml-89 overflow-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-6 sm:mt-7 sm:pb-3 text-red-700 hover:text-red-900 font-semibold"
      >
        <SquareArrowLeft /> Back
      </button>

      {/* Header */}
      <h1 className="text-2xl sm:text-3xl font-bold text-green-800 mb-4">Full Body Stretch</h1>
      <p className="text-gray-700 mb-4 max-w-full sm:max-w-2xl text-sm sm:text-base">
        A quick full-body stretch routine to increase flexibility, release tension, and energize your body. Can be done in 15 minutes.
      </p>

      {/* Duration & Benefits */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-6">
        <div className="flex items-center gap-2 text-gray-700">
          <Clock className="w-5 h-5 text-green-600" /> 15 mins
        </div>
        <div className="flex items-center gap-2 text-gray-700">
          <Heart className="w-5 h-5 text-pink-600" /> Benefits: {benefits.length}
        </div>
      </div>

      {/* Benefits List */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-xl sm:text-2xl font-semibold text-green-700 mb-2">Benefits</h2>
        <ul className="list-disc list-inside text-gray-600 text-sm sm:text-base">
          {benefits.map((benefit, idx) => (
            <li key={idx}>{benefit}</li>
          ))}
        </ul>
      </div>

      {/* Steps */}
      <div>
        <h2 className="text-xl sm:text-2xl font-semibold text-green-700 mb-4">Steps</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {stretchSteps.map((step) => (
            <div
              key={step.step}
              className="bg-white rounded-2xl shadow-md p-4 sm:p-6 flex flex-col items-center gap-3 hover:shadow-lg transition w-full"
            >
              <img
                src={step.img}
                alt={step.title}
                className="w-full h-60 sm:h-72 object-cover rounded-xl"
              />
              <div className="flex items-center gap-2 sm:gap-3">
                <Check className="w-5 h-5 sm:w-6 sm:h-6 text-green-500" />
                <h3 className="font-semibold text-green-800 text-sm sm:text-base">
                  Step {step.step}: {step.title}
                </h3>
              </div>
              <p className="text-gray-600 text-center text-sm sm:text-base">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BodyStretch;
