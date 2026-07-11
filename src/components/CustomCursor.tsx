import React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCustomCursor } from "../hooks/useCustomCursor";

export function CustomCursor() {
  const { position, isHovered, isVisible } = useCustomCursor();

  // Create smooth spring animations for the cursor follower ring
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 40, stiffness: 400, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  React.useEffect(() => {
    cursorX.set(position.x);
    cursorY.set(position.y);
  }, [position.x, position.y, cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Follower Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-brand-accent pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        animate={{
          scale: isHovered ? 1.8 : 1.0,
          backgroundColor: isHovered ? "rgba(212, 175, 55, 0.05)" : "rgba(212, 175, 55, 0)",
          borderColor: isHovered ? "rgba(212, 175, 55, 0.8)" : "rgba(212, 175, 55, 0.3)",
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.2 }}
      />
      
      {/* Inner Solid Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-brand-accent rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
        style={{
          x: position.x,
          y: position.y,
        }}
        animate={{
          scale: isHovered ? 0.5 : 1.0,
        }}
      />
    </>
  );
}
