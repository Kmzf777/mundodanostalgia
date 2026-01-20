"use client";

import { AnimatePresence, motion, Variants } from "framer-motion";

import { cn } from "@/lib/utils";

interface GradualSpacingProps {
  text: string;
  duration?: number;
  delayMultiple?: number;
  framerProps?: Variants;
  className?: string;
  containerClassName?: string;
}

function GradualSpacing({
  text,
  duration = 0.5,
  delayMultiple = 0.04,
  framerProps = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  },
  className,
  containerClassName,
}: GradualSpacingProps) {
  return (
    <div className={cn("flex justify-start flex-wrap gap-3", containerClassName)}>
      <AnimatePresence>
        {text.split(" ").map((word, i) => (
          <div key={i} className="flex whitespace-nowrap">
            {word.split("").map((char, j) => (
              <motion.h1
                key={j}
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={framerProps}
                transition={{ duration, delay: (i * word.length + j) * delayMultiple }}
                className={cn("drop-shadow-sm", className)}
              >
                {char}
              </motion.h1>
            ))}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export { GradualSpacing };
