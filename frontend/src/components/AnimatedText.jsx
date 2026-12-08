import { motion } from "framer-motion";

// Animates a string word-by-word as it enters the viewport
export function AnimatedText({ text, className = "", delay = 0, highlight = [] }) {
  const words = text.split(" ");

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.06, delayChildren: delay },
    },
  };

  const child = {
    hidden: { opacity: 0, y: 30, rotateX: -40 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { type: "spring", damping: 14, stiffness: 120 },
    },
  };

  return (
    <motion.span
      className={`inline-block ${className}`}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      style={{ perspective: 1000 }}
    >
      {words.map((word, i) => {
        const isHighlighted = highlight.includes(word.replace(/[^a-zA-Z]/g, ""));
        return (
          <motion.span
            key={i}
            variants={child}
            className={`inline-block mr-[0.25em] ${
              isHighlighted ? "gradient-text" : ""
            }`}
            style={{ transformOrigin: "bottom" }}
          >
            {word}
          </motion.span>
        );
      })}
    </motion.span>
  );
}

// Continuously typing/erasing rotating text (for hero subheading)
import { useState, useEffect } from "react";

export function TypingText({ phrases = [], className = "" }) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (phrases.length === 0) return;
    if (subIndex === phrases[index].length + 1 && !deleting) {
      const t = setTimeout(() => setDeleting(true), 1500);
      return () => clearTimeout(t);
    }
    if (subIndex === 0 && deleting) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % phrases.length);
      return;
    }
    const timeout = setTimeout(
      () => setSubIndex((prev) => prev + (deleting ? -1 : 1)),
      deleting ? 45 : 90
    );
    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting, phrases]);

  return (
    <span className={className}>
      {phrases[index]?.substring(0, subIndex)}
      <span className="inline-block w-[2px] h-[1em] bg-accent-400 ml-1 animate-pulse align-middle" />
    </span>
  );
}
