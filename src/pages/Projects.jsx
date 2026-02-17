import React from "react";
import { motion } from "framer-motion";

import project1 from "../../public/image/project11.png";
import project2 from "../../public/image/project2.png";
import project3 from "../../public/image/project3.png";

export default function Project() {
  const projectList = [
    {
      title: "Admin dashboard",
      desc: "Modern login page built with React & Tailwind",
      img: project1,
    },
    {
      title: "Country website",
      desc: "Country website with cart functionality",
      img: project2,
    },
    {
      title: "Figma design",
      desc: "Figma dashboard design with React & Tailwind",
      img: project3,
    },
  ];

  return (
    <section className="pt-24 min-h-screen bg-gray-100 px-6 py-20">
      <h1 className="text-4xl font-bold text-center mb-12">
        My Projects
      </h1>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projectList.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            {/* Image */}
            <div className="h-52 overflow-hidden">
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-full object-cover hover:scale-110 transition duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-3">
                {project.title}
              </h2>
              <p className="text-gray-600">{project.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
