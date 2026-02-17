import React from "react";
import { motion } from "framer-motion";

export default function Button({ text, onClick, variant = "primary" }) {
  const baseStyle = "px-6 py-3 rounded-xl font-semibold transition duration-300";

  const styles = {
    primary:
      "bg-gradient-to-r from-purple-600 to-blue-500 text-white hover:shadow-xl",
    outline:
      "border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      onClick={onClick}
      className={`${baseStyle} ${styles[variant]}`}
    >
      {text}
    </motion.button>
  );
}
