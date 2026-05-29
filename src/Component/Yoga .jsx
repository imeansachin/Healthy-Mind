import { Clock, Heart, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { SquareArrowLeft } from "lucide-react";

function Yoga() {
  const navigate = useNavigate();
  const yogaSteps = [
    {
      step: 1,
      title: "Sun Salutation",
      desc: "Flow through 5 rounds to energize your body.",
      img: "https://png.pngtree.com/png-clipart/20230806/original/pngtree-sun-salutation-surya-namaskara-mandala-beauty-design-vector-picture-image_9951453.png"
    },
    {
      step: 2,
      title: "Tree Pose",
      desc: "Improve balance and focus, hold for 30 seconds each side.",
      img:"https://bod-blog-assets.prod.cd.beachbodyondemand.com/bod-blog/wp-content/uploads/2024/04/30135217/tree-pose-960.png",
    },
    {
      step: 3,
      title: "Child’s Pose",
      desc: "Relax your spine and calm your mind, hold for 2 mins.",
      img: "https://amg.fpamg.net/1667005606989.jpg",
    },
    {
      step: 4,
      title: "Seated Forward Bend",
      desc: "Stretch hamstrings and back for 1 min.",
      img: "https://static.wixstatic.com/media/52dd53_9692f11cb6394d228e4a370aadba0328~mv2.jpg/v1/fill/w_3548,h_1996,al_c,q_90/seated%20forward%20bend.jpg",
    },
  ];

  const benefits = [
    "Reduces stress and anxiety",
    "Improves flexibility and posture",
    "Boosts focus and mindfulness",
    "Enhances overall well-being",
  ];

  return (
    <div className="min-h-screen w-full md:w-[78%] lg:w-[80%] bg-gradient-to-br from-blue-50 to-teal-50 p-6 sm:p-10 sm:mt-11 md:ml-89 lg:mr-80">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-2 mt-5 pt-4 text-red-700 hover:text-red-900 font-semibold"
      >
        <SquareArrowLeft />
        Back
      </button>

      {/* Header */}
      <h1 className="text-2xl sm:text-3xl font-bold text-blue-800 mb-4">Morning Yoga Flow</h1>
      <p className="text-gray-700 mb-4 max-w-full sm:max-w-2xl text-sm sm:text-base">
        Start your day with a calm mind and energized body. This yoga sequence is designed for beginners and can be done in 15 minutes.
      </p>

      {/* Duration & Benefits */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-6">
        <div className="flex items-center gap-2 text-gray-700">
          <Clock className="w-5 h-5 text-blue-600" /> 15 mins
        </div>
        <div className="flex items-center gap-2 text-gray-700">
          <Heart className="w-5 h-5 text-pink-600" /> Benefits: {benefits.length}
        </div>
      </div>

      {/* Benefits List */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-xl sm:text-2xl font-semibold text-blue-700 mb-2">Benefits</h2>
        <ul className="list-disc list-inside text-gray-600 text-sm sm:text-base">
          {benefits.map((benefit, idx) => (
            <li key={idx}>{benefit}</li>
          ))}
        </ul>
      </div>

      {/* Steps */}
      <div>
        <h2 className="text-xl sm:text-2xl font-semibold text-blue-700 mb-4">Steps</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {yogaSteps.map((step) => (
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
                <h3 className="font-semibold text-blue-800 text-sm sm:text-base">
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

export default Yoga;
