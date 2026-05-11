"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const cursorRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 400 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const clickable = target.closest(
        "a, button, [role='button'], input, textarea, select, [data-cursor='pointer'], [data-cursor-text]"
      );

      if (clickable) {
        setIsHovering(true);
        const text = clickable.getAttribute("data-cursor-text");
        if (text) setCursorText(text);
      } else {
        setIsHovering(false);
        setCursorText("");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      >
        <motion.div
          className="relative flex items-center justify-center rounded-full border border-white"
          animate={{
            width: isHovering ? (cursorText ? 80 : 48) : 16,
            height: isHovering ? (cursorText ? 80 : 48) : 16,
            x: isHovering ? (cursorText ? -40 : -24) : -8,
            y: isHovering ? (cursorText ? -40 : -24) : -8,
            backgroundColor: isHovering
              ? cursorText
                ? "rgba(0, 229, 255, 0.15)"
                : "rgba(255, 255, 255, 0.1)"
              : "rgba(255, 255, 255, 1)",
            borderColor: isHovering ? "#00e5ff" : "rgba(255, 255, 255, 0.8)",
          }}
          transition={{
            type: "spring",
            damping: 20,
            stiffness: 300,
          }}
        >
          {cursorText && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-[10px] font-heading font-semibold uppercase tracking-wider text-electric-cyan"
            >
              {cursorText}
            </motion.span>
          )}
        </motion.div>
      </motion.div>

      {/* Trailing glow */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          x: useSpring(mouseX, { damping: 30, stiffness: 200 }),
          y: useSpring(mouseY, { damping: 30, stiffness: 200 }),
        }}
      >
        <motion.div
          className="rounded-full bg-electric-cyan/10 blur-xl"
          animate={{
            width: isHovering ? 64 : 32,
            height: isHovering ? 64 : 32,
            x: isHovering ? -32 : -16,
            y: isHovering ? -32 : -16,
            opacity: isHovering ? 0.6 : 0.3,
          }}
          transition={{ type: "spring", damping: 20, stiffness: 200 }}
        />
      </motion.div>
    </>
  );
}
