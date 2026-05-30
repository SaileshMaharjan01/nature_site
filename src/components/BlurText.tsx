"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface BlurTextProps {
  text: string;
  className?: string;
}

export default function BlurText({ text, className }: BlurTextProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.1 });
  const words = text.split(" ");

  return (
    <p
      ref={ref}
      className={`flex flex-wrap justify-center gap-x-[0.28em] ${className}`}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ filter: "blur(10px)", opacity: 0, y: 50 }}
          animate={
            isInView
              ? {
                  filter: ["blur(10px)", "blur(5px)", "blur(0px)"],
                  opacity: [0, 0.5, 1],
                  y: [50, -5, 0],
                }
              : {}
          }
          transition={{
            duration: 0.7,
            times: [0, 0.5, 1],
            ease: "easeOut",
            delay: (i * 100) / 1000,
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}
