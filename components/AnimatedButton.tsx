"use client";

import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function AnimatedButton() {

  const celebrate = () => {

    confetti({
      particleCount: 220,
      spread: 120,
      origin: { y: .6 }
    });

    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth"
    });

  };

  return (

    <motion.button

      onClick={celebrate}

      whileHover={{
        scale: 1.08,
        y: -5
      }}

      whileTap={{
        scale: .95
      }}

      className="group relative mt-12 overflow-hidden rounded-full px-10 py-5 text-lg font-bold text-white"

    >

      <span className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-500 transition-all duration-500 group-hover:scale-110" />

      <span className="absolute inset-0 animate-pulse bg-white/10" />

      <span className="relative">
        Begin Journey ✨
      </span>

    </motion.button>

  );

}