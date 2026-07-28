"use client";

import { useEffect, useState } from "react";

type Star = {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
};

type ShootingStar = {
  id: number;
  top: number;
  left: number;
  duration: number;
};

export default function StarBackground() {
  const [stars, setStars] = useState<Star[]>([]);
  const [shootingStars, setShootingStars] = useState<ShootingStar[]>([]);

  // Generate stars only on the client
  useEffect(() => {
    const generatedStars: Star[] = Array.from({ length: 350 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 2,
      delay: Math.random() * 6,
      opacity: Math.random() * 0.8 + 0.2,
    }));

    setStars(generatedStars);
  }, []);

  // Shooting stars
  useEffect(() => {
    const interval = setInterval(() => {
      setShootingStars((prev) => [
        ...prev,
        {
          id: Date.now(),
          top: Math.random() * 40,
          left: Math.random() * 70,
          duration: 1.5,
        },
      ]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 -z-20 overflow-hidden bg-black">
      {/* Nebula */}
      <div className="absolute left-[-250px] top-[-200px] h-[700px] w-[700px] rounded-full bg-fuchsia-600/20 blur-[180px]" />
      <div className="absolute right-[-250px] bottom-[-250px] h-[700px] w-[700px] rounded-full bg-cyan-500/20 blur-[180px]" />
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-700/10 blur-[170px]" />

      {/* Stars */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute animate-twinkle rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}

      {/* Shooting Stars */}
      {shootingStars.map((star) => (
        <span
          key={star.id}
          className="shooting-star"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            animationDuration: `${star.duration}s`,
          }}
          onAnimationEnd={() =>
            setShootingStars((prev) =>
              prev.filter((item) => item.id !== star.id)
            )
          }
        />
      ))}
    </div>
  );
}