import React from "react";
import { motion } from "framer-motion";

export default function AnimatedCircleImage({ img }) {
  return (
    <motion.div
      className="w-80 h-80 md:w-96 md:h-96 rounded-full flex items-center justify-center bg-white shadow-2xl mx-auto overflow-hidden"
      animate={{ y: [0, -20, 0] }}
      transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
    >
      <motion.img
        src={img}
        alt="developer"
        className="w-[85%] h-[85%] object-contain"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      />
    </motion.div>
  );
}
