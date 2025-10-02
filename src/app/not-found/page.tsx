"use client";

import Image from "next/image";
import Astro from "../components/Astro";
import { useRef, useEffect } from "react";
import { Orbitron } from "next/font/google";

const orbitron = Orbitron({ subsets: ["latin"], weight: "700" });

export default function Home() {
  const stars = Array.from({ length: 200 }).map(() => ({
    top: Math.random() * 100 + "vh",
    left: Math.random() * 100 + "vw",
    size: Math.random() * 2 + 1 + "px",
  }));

  const astroRef = useRef<HTMLDivElement>(null);
  const position = useRef({ x: 0, y: 0 });
  const direction = useRef({ x: 1, y: 1 });
  const speed = useRef({ x: 1, y: 1 });

  useEffect(() => {
    //inital position
    position.current.x = Math.random() * (window.innerWidth - 75);
    position.current.y = Math.random() * (window.innerHeight - 75);

    direction.current.x = Math.random() > 0.5 ? 1 : -1;
    direction.current.y = Math.random() > 0.5 ? 1 : -1;

    const animate = () => {
      const astro = astroRef.current;
      if (!astro) return;

      const rect = astro.getBoundingClientRect();
      const width = rect.width || 50;
      const height = rect.height || 50;

      position.current.x += speed.current.x * direction.current.x;
      position.current.y += speed.current.y * direction.current.y;

      if (
        position.current.x + width > window.innerWidth ||
        position.current.x < 0
      ) {
        direction.current.x *= -1;
        position.current.x = Math.max(
          0,
          Math.min(position.current.x, window.innerWidth - width)
        );
      }
      if (
        position.current.y + height > window.innerHeight ||
        position.current.y < 0
      ) {
        direction.current.y *= -1;
        position.current.y = Math.max(
          0,
          Math.min(position.current.y, window.innerHeight - height)
        );
      }

      astroRef.current!.style.transform = `translate(${position.current.x}px,${position.current.y}px)`;

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  const starsRef = useRef<HTMLDivElement[]>([]);

  return (
    <div className="bg-black w-screen h-screen relative">
      {stars.map((star, i) => (
        <div
          key={i}
          className="absolute bg-white rounded-full animate-pulse"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
          }}
        />
      ))}
      <div className="absolute w-max h-max" ref={astroRef}>
        <div
          className="absolute animate-spin"
          style={{ animationDuration: "5s" }}
        >
          <Astro />
        </div>
      </div>

      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="relative">
          <h1
            className={`${orbitron.className} text-7xl text-center font-bold font-sans`}
          >
            404
          </h1>
          <h3
            className={`${orbitron.className} text-4xl text-center font-sans `}
          >
            Lost in Space...
          </h3>
        </div>
      </div>
    </div>
  );
}
