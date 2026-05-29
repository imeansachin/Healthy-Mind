import { useNavigate } from "react-router-dom";

function DoctorCard() {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-sm mx-auto bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

      <img
        className="h-24 w-24 rounded-full border-4 border-red-500 object-cover"
        src="https://thumbs.dreamstime.com/b/doctor-black-woman-22447586.jpg"
        alt="Doctor"
      />

      <h1 className="mt-4 text-xl sm:text-2xl font-bold text-center">
        Dr. Jackie Rock
      </h1>

      <h6 className="text-red-600 font-semibold">
        Cardiologist
      </h6>

      <p className="text-center text-gray-600 mt-3 text-sm sm:text-base">
        Experienced heart specialist dedicated to providing
        personalized care and treatment for patients.
      </p>

      <div className="flex items-center gap-2 mt-3">
        <span className="text-yellow-500">⭐⭐⭐⭐⭐</span>
        <span className="text-sm text-gray-500">(4.9)</span>
      </div>

      <button
        onClick={() => navigate("/DoctorBooking")}
        className="mt-5 w-full bg-red-600 text-white py-3 rounded-xl font-semibold hover:bg-red-700 transition duration-300"
      >
        Book Appointment
      </button>
    </div>
  );
}

export default DoctorCard;