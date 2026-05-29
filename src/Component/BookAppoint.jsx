import { Search } from "lucide-react";
import { motion } from "framer-motion";
import DoctorCard from "./DoctorCard";

function BookAppoint() {
  return (
    <div className="min-h-screen w-full md:w-[80%] md:ml-80 bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 sm:p-6">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center md:text-left mb-8"
      >
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
          Find Your Doctor
        </h1>

        <p className="mt-3 text-gray-600 text-lg">
          Book appointments with trusted healthcare professionals.
        </p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="relative max-w-2xl mx-auto md:mx-0 mb-10"
      >
        <Search
          size={22}
          className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
        />

        <input
          type="text"
          placeholder="Search Doctor, Specialist..."
          className="w-full h-14 pl-14 pr-4 rounded-2xl border border-gray-200 shadow-lg bg-white/80 backdrop-blur-md focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all"
        />
      </motion.div>

      {/* Quick Categories */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-8">
        {[
          "Cardiologist",
          "Dentist",
          "Neurologist",
          "Dermatologist",
          "Psychiatrist",
        ].map((item, index) => (
          <button
            key={index}
            className="px-5 py-2 whitespace-nowrap rounded-full bg-white shadow-md hover:bg-blue-500 hover:text-white transition-all duration-300"
          >
            {item}
          </button>
        ))}
      </div>

      {/* Doctors Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        <motion.div
          whileHover={{ y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <DoctorCard />
        </motion.div>

        <motion.div
          whileHover={{ y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <DoctorCard />
        </motion.div>

        <motion.div
          whileHover={{ y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <DoctorCard />
        </motion.div>

        <motion.div
          whileHover={{ y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <DoctorCard />
        </motion.div>

        <motion.div
          whileHover={{ y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <DoctorCard />
        </motion.div>

        <motion.div
          whileHover={{ y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <DoctorCard />
        </motion.div>
      </motion.div>
    </div>
  );
}

export default BookAppoint;