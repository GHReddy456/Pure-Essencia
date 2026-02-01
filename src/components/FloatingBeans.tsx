"use client";

import { motion } from "framer-motion";
import { Coffee } from "lucide-react";
import { useEffect, useState } from "react";

export default function FloatingBeans() {
  const [beans, setBeans] = useState<any[]>([]);

  useEffect(() => {
    const newBeans = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      duration: 10 + Math.random() * 20,
      delay: Math.random() * 5,
      scale: 0.5 + Math.random() * 1.5,
      rotation: Math.random() * 360,
    }));
    setBeans(newBeans);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {beans.map((bean) => (
        <motion.div
          key={bean.id}
          className="absolute text-[#C5A059]/20"
          initial={{ 
            left: bean.left, 
            top: "110%", 
            rotate: bean.rotation,
            scale: bean.scale 
          }}
          animate={{
            top: "-10%",
            rotate: bean.rotation + 360,
          }}
          transition={{
            duration: bean.duration,
            repeat: Infinity,
            delay: bean.delay,
            ease: "linear",
          }}
        >
          <Coffee size={40} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
}
