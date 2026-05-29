import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function DoctorBooking() {
  const [medium, setMedium] = useState("online");
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    reason: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Appointment Confirmed!");
  };

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center text-white px-4 md:px-0 md:ml-89">
      {/* Back Button */}
      <div className="w-full max-w-2xl flex justify-start mt-6 md:mt-8 md:mr-78">
        <button
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-xl shadow hover:bg-blue-600 transition "
          onClick={() => navigate("/BookAppoint")}
        >
          <ArrowLeft />
          Back
        </button>
      </div>

      {/* Form Container */}
      <div className="bg-gray-900 w-full max-w-2xl rounded-2xl shadow-lg p-6 mt-6 md:mt-10">
        <h2 className="text-center text-xl font-semibold mb-6">Appointment Details</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Patient Name */}
          <div>
            <label className="block mb-1 text-sm">Patient Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 focus:ring focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Appointment Date & Time */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block mb-1 text-sm">Appointment Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 focus:ring focus:ring-blue-500 outline-none"
                required
              />
            </div>

            <div className="flex-1">
              <label className="block mb-1 text-sm">Appointment Time</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 focus:ring focus:ring-blue-500 outline-none"
                required
              />
            </div>
          </div>

          {/* Medium of Appointment */}
          <div>
            <label className="block mb-2 text-sm">Medium of Appointment</label>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={() => setMedium("online")}
                className={`flex-1 py-3 rounded-lg border ${
                  medium === "online"
                    ? "bg-blue-600 border-blue-500"
                    : "bg-gray-800 border-gray-700"
                }`}
              >
                Online
              </button>
              <button
                type="button"
                onClick={() => setMedium("offline")}
                className={`flex-1 py-3 rounded-lg border ${
                  medium === "offline"
                    ? "bg-blue-600 border-blue-500"
                    : "bg-gray-800 border-gray-700"
                }`}
              >
                Offline
              </button>
            </div>

            {medium === "online" && (
              <p className="text-xs text-gray-400 mt-2">
                A Google Meet link will be sent to your registered email before
                the appointment.
              </p>
            )}
          </div>

          {/* Reason for Appointment */}
          <div>
            <label className="block mb-1 text-sm">Reason for Appointment</label>
            <textarea
              name="reason"
              placeholder="e.g. Annual check-up, feeling unwell..."
              value={formData.reason}
              onChange={handleChange}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 h-24 resize-none focus:ring focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-semibold transition"
          >
            Confirm Appointment
          </button>
        </form>
      </div>
    </div>
  );
}
