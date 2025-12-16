import React, { useEffect, useState, createContext, useContext } from 'react';
import { motion } from 'framer-motion';
import { CursorContextType, CursorType } from '../types';

export const CursorContext = createContext<CursorContextType>({
  cursorType: 'default',
  setCursorType: () => {},
});

export const useCursor = () => useContext(CursorContext);

export const CustomCursor: React.FC = () => {
  const { cursorType } = useCursor();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener("mousemove", mouseMove);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 8,
      y: mousePosition.y - 8,
      height: 16,
      width: 16,
      backgroundColor: "#ccff00",
      mixBlendMode: "difference" as const,
    },
    hover: {
      x: mousePosition.x - 32,
      y: mousePosition.y - 32,
      height: 64,
      width: 64,
      backgroundColor: "#ccff00",
      mixBlendMode: "difference" as const,
    },
    text: {
      x: mousePosition.x - 2,
      y: mousePosition.y - 16,
      height: 32,
      width: 4,
      backgroundColor: "#ccff00",
      mixBlendMode: "difference" as const,
    },
    view: {
      x: mousePosition.x - 40,
      y: mousePosition.y - 40,
      height: 80,
      width: 80,
      backgroundColor: "#ffffff",
      mixBlendMode: "difference" as const,
    }
  };

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-50 flex items-center justify-center"
        variants={variants}
        animate={cursorType}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
          mass: 0.5 // lighter mass for quicker response
        }}
      >
        {cursorType === 'view' && (
          <span className="text-black text-[10px] font-mono font-bold tracking-widest">VIEW</span>
        )}
      </motion.div>
    </>
  );
};
