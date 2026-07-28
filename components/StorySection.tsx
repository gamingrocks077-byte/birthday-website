"use client";

import { motion } from "framer-motion";

const lines = [
  "Sometimes...",
  "Life moves so fast...",
  "People forget...",
  "How amazing they truly are.",
  "",
  "But today...",
  "",
  "Everything pauses.",
  "",
  "Because today...",
  "",
  "The world celebrates someone special.",
  "",
  "You.",
  "❤️",
];

export default function StorySection() {
  return (
    <section className="relative flex flex-col items-center justify-center bg-black px-6 py-40 overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent" />

      {lines.map((line, index) => (
        <motion.div
          key={index}
          initial={{
            opacity: 0,
            y: 120,
            scale: 0.9,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{
            duration: 1,
            delay: index * 0.08,
          }}
          className="relative z-10 my-28 text-center"
        >
          <h2 className="text-3xl md:text-6xl font-bold text-white">
            {line}
          </h2>
        </motion.div>
      ))}

    </section>
  );
}