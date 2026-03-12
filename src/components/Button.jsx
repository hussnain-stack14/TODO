import React from "react";
import { motion } from "framer-motion";

const Button = ({
  children,
  type = "button",
  onClick,
  className,
  variant = "primary",
}) => {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick}
      className={`relative overflow-hidden py-2.5 px-6 rounded-xl font-medium transition-all duration-300 ${
        variant === "primary"
          ? "btn-primary text-white"
          : "bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/10"
      } ${className}`}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export default Button;
