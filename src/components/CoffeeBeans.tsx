"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { useEffect, useState, useRef, useMemo } from "react";

const CoffeeBeanSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C7.5 2 4 5.5 4 10C4 15.5 8 22 12 22C16 22 20 15.5 20 10C20 5.5 16.5 2 12 2ZM12 19C10.5 19 9.5 17.5 9.5 15C9.5 12.5 10.5 11 12 11C13.5 11 14.5 12.5 14.5 15C14.5 17.5 13.5 19 12 19ZM13 4.5C15.5 5 17.5 7 17.5 10C17.5 12.5 16 15 14 17L13 16C14.5 14.5 15.5 12.5 15.5 10C15.5 8 14.5 6.5 13 5.5V4.5Z" />
  </svg>
);

const Bean = ({ index }: { index: number }) => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState(0);
  const [duration, setDuration] = useState(0);
  const [delay, setDelay] = useState(0);
  const [blur, setBlur] = useState(0);

  useEffect(() => {
    setCoords({
      x: Math.random() * 100,
      y: Math.random() * 100,
    });
    setSize(Math.random() * 20 + 10);
    setDuration(Math.random() * 20 + 20);
    setDelay(Math.random() * 20);
    setBlur(Math.random() * 4);
  }, []);

  if (size === 0) return null;

  return (
    <motion.div
      initial={{ 
        x: `${coords.x}vw`, 
        y: "-10vh", 
        rotate: 0,
        opacity: 0,
        filter: `blur(${blur}px)`
      }}
      animate={{ 
        y: "110vh",
        rotate: 360 * (index % 2 === 0 ? 1 : -1),
        opacity: [0, 0.4, 0.4, 0],
        x: [`${coords.x}vw`, `${coords.x + (Math.random() * 20 - 10)}vw`]
      }}
      transition={{ 
        duration: duration, 
        repeat: Infinity, 
        ease: "linear",
        delay: delay
      }}
      className="absolute pointer-events-none z-0"
      style={{ width: size, height: size }}
    >
      <CoffeeBeanSVG 
        className="text-[#C5A059]/30 w-full h-full" 
      />
    </motion.div>
  );
};

export default function CoffeeBeans() {
  const [mounted, setMounted] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(useTransform(mouseX, [0, 2000], [20, -20]), { stiffness: 50, damping: 30 });
  const springY = useSpring(useTransform(mouseY, [0, 2000], [20, -20]), { stiffness: 50, damping: 30 });

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  if (!mounted) return <div className="fixed inset-0 bg-[#0D1B1E]" />;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Background layer */}
      {Array.from({ length: 15 }).map((_, i) => (
        <Bean key={`bg-${i}`} index={i} />
      ))}
      
      {/* Interactive layer */}
      <motion.div 
        className="absolute inset-0 z-10 opacity-20"
        style={{
          x: springX,
          y: springY,
        }}
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <Bean key={`int-${i}`} index={i} />
        ))}
      </motion.div>

      {/* Foreground layer (more blurred) */}
      <div className="absolute inset-0 z-20 blur-sm opacity-10">
        {Array.from({ length: 5 }).map((_, i) => (
          <Bean key={`fg-${i}`} index={i} />
        ))}
      </div>
    </div>
  );
}
