import React from "react";
import { motion } from "framer-motion";
import Button from "./Button";
import { useNavigate } from "react-router-dom";
import AnimatedCircleImage from "./AnimatedCircleImage";
import img from "../../public/image/developer.png"; // tumhari image path

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="pt-24 min-h-screen flex items-center justify-center bg-linear-to-br from-purple-600 via-blue-500 to-indigo-600 text-white px-6">

      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Hi, I'm <span className="text-yellow-300">Uzma</span> 👋
          </h1>

          <p className="mt-6 text-lg text-gray-200">
            A passionate Frontend Developer creating modern and beautiful
            web experiences with React & Tailwind.
          </p>

          <div className="mt-8 flex gap-6">
            <Button text="View Projects" onClick={() => navigate("/projects")} />
            <Button text="Contact Me" variant="outline" />
          </div>
        </motion.div>

        {/* Right Animated Circular Image */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="flex justify-center"
        >
          <AnimatedCircleImage img={img} />
        </motion.div>

      </div>
    </section>
  );
}
