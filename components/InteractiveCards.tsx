"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import confetti from "canvas-confetti";
type CardData = {
  id: number;
  emoji: string;
  title: string;
  color: string;
  message: string;
};

const cards: CardData[] = [
  {
    id: 1,
    emoji: "❤️",
    title: "Open When You're Happy",
    color: "from-pink-500 to-rose-500",
    message:
      "Happiness becomes even more beautiful when you share it. Keep smiling because your smile makes the world brighter.",
  },
  {
    id: 2,
    emoji: "😢",
    title: "Open When You're Sad",
    color: "from-blue-500 to-cyan-500",
    message:
      "Every storm eventually ends. Even on difficult days, remember how valuable, loved, and appreciated you truly are.",
  },
  {
    id: 3,
    emoji: "💪",
    title: "Need Motivation",
    color: "from-orange-500 to-yellow-500",
    message:
      "You have already overcome challenges you once thought were impossible. Keep believing in yourself.",
  },
  {
    id: 4,
    emoji: "😂",
    title: "Need A Laugh",
    color: "from-green-500 to-emerald-500",
    message:
      "You're not getting older... you're becoming a limited edition with extra features!",
  },
  {
    id: 5,
    emoji: "🌟",
    title: "One Secret",
    color: "from-purple-500 to-indigo-500",
    message:
      "The secret is simple... you deserve more happiness than you probably give yourself credit for.",
  },
  {
    id: 6,
    emoji: "🎁",
    title: "Final Surprise",
    color: "from-fuchsia-600 to-pink-500",
    message:
      "Click this card and something magical will happen...",
  },
];

export default function InteractiveCards() {
  const [selected, setSelected] = useState<CardData | null>(null);

  function openCard(card: CardData) {
    setSelected(card);

    if (card.id === 6) {
      confetti({
        particleCount: 250,
        spread: 130,
        origin: { y: 0.6 },
      });
    }
  }

  return (
    <section className="relative py-32 px-6">

      <div className="mx-auto max-w-7xl">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center text-5xl font-black text-white"
        >
          Choose Any Card
        </motion.h2>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {cards.map((card) => (

            <motion.div
              key={card.id}
              whileHover={{
                y: -12,
                scale: 1.03,
              }}
              whileTap={{
                scale: .98,
              }}
              onClick={() => openCard(card)}
              className="group cursor-pointer"
            >

              <div
                className={`relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 h-80 transition-all duration-500`}
              >

                <div
                  className={`absolute inset-0 opacity-20 bg-gradient-to-br ${card.color}`}
                />

                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10 blur-3xl" />

                <div className="relative z-10 flex h-full flex-col justify-between">

                  <div>

                    <div className="text-6xl">
                      {card.emoji}
                    </div>

                    <h3 className="mt-6 text-3xl font-bold text-white">
                      {card.title}
                    </h3>

                  </div>

                  <motion.div

                    animate={{
                      x: [0, 10, 0],
                    }}

                    transition={{
                      repeat: Infinity,
                      duration: 2,
                    }}

                    className="text-gray-300"

                  >
                    Click To Open →
                  </motion.div>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>      <AnimatePresence>

        {selected && (

          <motion.div

            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}

            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-6"

            onClick={() => setSelected(null)}

          >

            <motion.div

              initial={{
                scale: .7,
                opacity: 0,
                rotateX: -20,
              }}

              animate={{
                scale: 1,
                opacity: 1,
                rotateX: 0,
              }}

              exit={{
                scale: .8,
                opacity: 0,
              }}

              transition={{
                duration: .45,
              }}

              onClick={(e) => e.stopPropagation()}

              className="relative max-w-xl rounded-3xl border border-white/10 bg-white/10 p-10 backdrop-blur-2xl"

            >

              <div
                className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${selected.color} opacity-20`}
              />

              <div className="relative z-10">

                <div className="text-7xl">
                  {selected.emoji}
                </div>

                <h2 className="mt-6 text-4xl font-black text-white">
                  {selected.title}
                </h2>

                <p className="mt-8 text-lg leading-9 text-gray-200">
                  {selected.message}
                </p>

                {selected.id === 6 && (

                  <motion.div

                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}

                    className="mt-10 rounded-2xl bg-white/10 p-6"

                  >

                    <h3 className="text-2xl font-bold text-white">
                      🎉 Happy Birthday! 🎉
                    </h3>

                    <p className="mt-4 text-gray-200">
                      I hope this year brings you unforgettable memories,
                      endless happiness, exciting adventures, and countless
                      reasons to smile. Never forget how special you are.
                    </p>

                  </motion.div>

                )}

                <motion.button

                  whileHover={{
                    scale: 1.05,
                  }}

                  whileTap={{
                    scale: .95,
                  }}

                  onClick={() => setSelected(null)}

                  className="mt-10 rounded-full bg-gradient-to-r from-fuchsia-600 to-cyan-500 px-8 py-3 font-bold text-white"

                >
                  Close
                </motion.button>

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </section>

  );

}