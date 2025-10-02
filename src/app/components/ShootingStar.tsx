"use client";
import { useState, useEffect } from "react";

export default function ShootingStar() {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [key, setKey] = useState(0); // force re-render to restart animation

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition({
        top: Math.random() * window.innerHeight,
        left: Math.random() * window.innerWidth,
      });
      setKey((prev) => prev + 1); // increment key to restart animation
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div
        key={key}
        className="absolute w-1.5 h-1.5 bg-amber-400 animate-pulse drop-shadow-[0_0_8px_#fbbf24] rounded-full animate-shootingStar"
        style={{ top: position.top, left: position.left }}
      ></div>

      <style jsx>{`
        @keyframes shootingStar {
          0% {
            transform: translate(0, 0);
            opacity: 1;
          }
          100% {
            transform: translate(400px, 200px);
            opacity: 0;
          }
        }

        .animate-shootingStar {
          animation: shootingStar 1s linear forwards;
        }
      `}</style>
    </>
  );
}
