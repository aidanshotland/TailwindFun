"use client";

import ShootingStar from "./components/ShootingStar";
import Typewriter from "./components/Typewriter";
import { useRef, useEffect } from "react";

export default function Landing() {
  const stars = Array.from({ length: 300 }).map(() => ({
    top: Math.random() * window.innerHeight, // number
    left: Math.random() * window.innerWidth, // number
    size: Math.random() * 2 + 1, // number
    vx: (Math.random() - 0.5) * 0.1,
    vy: (Math.random() - 0.5) * 0.1,
  }));

  const mouse = useRef({ x: 0, y: 0 });
  const starsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const animateStars = () => {
      starsRef.current.forEach((star, index) => {
        if (!star) return;

        const starData = stars[index];

        const depth = parseFloat(star.style.width) || 1;

        const offsetX =
          (mouse.current.x - window.innerWidth / 2) * 0.01 * depth;
        const offsetY =
          (mouse.current.y - window.innerHeight / 2) * 0.01 * depth;

        // Vertical
        if (starData.top < 0) {
          starData.top = 0;
          starData.vy *= -1;
        } else if (starData.top > window.innerHeight) {
          starData.top = window.innerHeight;
          starData.vy *= -1;
        }

        // Horizontal
        if (starData.left < 0) {
          starData.left = 0;
          starData.vx *= -1;
        } else if (starData.left > window.innerWidth) {
          starData.left = window.innerWidth;
          starData.vx *= -1;
        }

        star.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
      });

      requestAnimationFrame(animateStars);
    };

    animateStars();
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {stars.map((star, i) => (
        <div
          key={i}
          ref={(el) => {
            starsRef.current[i] = el!;
          }}
          className="absolute bg-white rounded-full animate-pulse"
          style={{
            top: star.top + "px",
            left: star.left + "px",
            width: star.size + "px",
            height: star.size + "px",
            animationDuration: `${0.5 + Math.random() * 1.5}s`,
          }}
        />
      ))}
      <ShootingStar />
      <div className="flex flex-col justify-center items-center h-screen gap-5">
        <h1 className="font-bold text-8xl font text-purple-400">
          Aidan Shotland
        </h1>
        <Typewriter
          words={[
            "Web Developer",
            "Full Stack Engineer",
            "Security Researcher",
            "ML Enthusiast",
          ]}
        />
      </div>
    </div>
  );
}
