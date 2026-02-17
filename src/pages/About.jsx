import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="pt-24 min-h-screen bg-gray-100 px-6 py-20">

      <div className="max-w-6xl mx-auto">

        {/* Top Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Profile"
              className="w-72 rounded-2xl shadow-lg"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl font-bold mb-6">
              About Me
            </h1>

            <p className="text-gray-600 mb-4">
              I am a passionate frontend developer who loves building
              beautiful and responsive web applications. I specialize
              in React and Tailwind CSS and enjoy creating smooth user
              experiences.
            </p>

            <p className="text-gray-600">
              My goal is to continuously learn new technologies and
              improve my skills to build modern and professional
              websites.
            </p>
          </motion.div>

        </div>

        {/* Skills Section */}
        <h2 className="text-3xl font-bold text-center mb-10">
          My Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {["React", "JavaScript", "Tailwind CSS"].map((skill, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-8 rounded-2xl shadow-md text-center"
            >
              <h3 className="text-xl font-semibold mb-2">
                {skill}
              </h3>
              <p className="text-gray-600">
                Experienced in building responsive and modern UI.
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
