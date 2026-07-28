"use client";

import { motion } from "framer-motion";
import TypingText from "./TypingText";
import AnimatedButton from "./AnimatedButton";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">

      {/* Glow Background */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-500/20 blur-[170px]" />

        <div className="absolute left-[20%] top-[20%] h-80 w-80 rounded-full bg-cyan-400/15 blur-[120px]" />

        <div className="absolute bottom-[10%] right-[15%] h-72 w-72 rounded-full bg-purple-700/20 blur-[120px]" />
      </div>

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.3 }}
        className="relative z-20 max-w-5xl text-center"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .5 }}
          className="mb-6 text-purple-300 tracking-[8px] uppercase text-sm"
        >
          A Special Surprise
        </motion.p>

        <motion.h1
          initial={{ scale: .8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1 }}
          className="text-7xl font-black leading-none md:text-9xl"
        >
          <span className="bg-gradient-to-r from-pink-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
            Happy
          </span>

          <br />

          <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-400 bg-clip-text text-transparent">
            Birthday
          </span>
        </motion.h1>

        <TypingText />

        <AnimatedButton />

        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{
            repeat: Infinity,
            duration: 2
          }}
          className="mt-20 text-gray-400"
        >
          ↓ Scroll
        </motion.div>
      </motion.div>
    </section>
  );
}