import { Clock, Heart, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { SquareArrowLeft } from 'lucide-react';

function Cardio() {
  const navigate = useNavigate();
  const cardioSteps = [
    {
      step: 1,
      title: "Jumping Jacks",
      desc: "Warm up your body with 1 minute of jumping jacks.",
      img: "https://media1.popsugar-assets.com/files/thumbor/vJLcbAmHiINyCCs9R-YI9G8jD6I/fit-in/1200x630/filters:format_auto-!!-:strip_icc-!!-:fill-!white!-/2015/02/20/992/n/1922729/d4fbc3fb8807a95e_3._Jumping-Jacks/i/Jumping-Jacks.jpg",
    },
    {
      step: 2,
      title: "High Knees",
      desc: "Run in place lifting your knees high, 30 seconds each side.",
      img: "https://storage.googleapis.com/sworkit-assets/images/exercises/standard/middle-frame/high-knee.jpg",
    },
    {
      step: 3,
      title: "Mountain Climbers",
      desc: "Keep your core tight and run in plank position for 30 seconds.",
      img: "https://www.verywellfit.com/thmb/DUJZwu-5jwFPF_30xe75Se2RIJ0=/4018x2679/filters:fill(FFDB5D,1)/4-MountainClimb-56fac9f65f9b582986736c50.jpg",
    },
    {
      step: 4,
      title: "Burpees",
      desc: "Full-body exercise, do 10 repetitions to boost heart rate.",
      img: "https://www.schavenaanjouwtoekomst.nl/sites/default/files/2020-01/iStock-1147316374.jpg",
    },
  ];

  const benefits = [
    "Improves cardiovascular health",
    "Burns calories and fat",
    "Boosts endurance and energy",
    "Strengthens heart and lungs",
  ];

  return (
    <div className="min-h-screen w-full sm:mt-11 md:w-[78%] bg-gradient-to-br from-red-50 to-orange-50 p-6 sm:p-10 md:ml-89 overflow-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-6 sm:mt-7 sm:pb-3 text-red-700 hover:text-red-900 font-semibold"
      >
        <SquareArrowLeft /> Back
      </button>

      {/* Header */}
      <h1 className="text-2xl sm:text-3xl font-bold text-red-800 mb-4">Cardio Training</h1>
      <p className="text-gray-700 mb-4 max-w-full sm:max-w-2xl text-sm sm:text-base">
        A quick cardio routine to get your heart pumping, burn calories, and increase endurance. Can be done in 15 minutes.
      </p>

      {/* Duration & Benefits */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-6">
        <div className="flex items-center gap-2 text-gray-700">
          <Clock className="w-5 h-5 text-red-600" /> 15 mins
        </div>
        <div className="flex items-center gap-2 text-gray-700">
          <Heart className="w-5 h-5 text-pink-600" /> Benefits: {benefits.length}
        </div>
      </div>

      {/* Benefits List */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-xl sm:text-2xl font-semibold text-red-700 mb-2">Benefits</h2>
        <ul className="list-disc list-inside text-gray-600 text-sm sm:text-base">
          {benefits.map((benefit, idx) => (
            <li key={idx}>{benefit}</li>
          ))}
        </ul>
      </div>

      {/* Steps */}
      <div>
        <h2 className="text-xl sm:text-2xl font-semibold text-red-700 mb-4">Steps</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {cardioSteps.map((step) => (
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
                <h3 className="font-semibold text-red-800 text-sm sm:text-base">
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

export default Cardio;
