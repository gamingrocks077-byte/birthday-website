"use client";

import { TypeAnimation } from "react-type-animation";

export default function TypingText() {
  return (
    <TypeAnimation
      sequence={[
        "There are billions of people in the world...",
        2000,
        "But today, only one matters.",
        2000,
        "Because today is your day. ❤️",
        3000,
      ]}
      wrapper="p"
      speed={55}
      repeat={Infinity}
      className="mt-8 text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
    />
  );
}