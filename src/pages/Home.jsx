import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="pt-24 min-h-screen bg-linear-to-br from-blue-50 to-purple-100 px-6 flex items-center">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Hi, I'm <span className="text-black-600">Uzma</span> <br /> Frontend Developer
          </h1>

          <p className="text-gray-600 mb-8">
            I build modern, responsive websites using React and Tailwind.
            Passionate about creating beautiful UI and smooth user experience.
          </p>

          <div className="flex gap-4">
            {/* Navigate to Projects */}
            <button
              onClick={() => navigate("/project")}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              View Projects
            </button>

            {/* Navigate to Contact */}
            <button
              onClick={() => navigate("/contact")}
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition"
            >
              Contact Me
            </button>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
            alt="Developer illustration"
            className="w-80"
          />
        </motion.div>

      </div>
    </section>
  );
}
