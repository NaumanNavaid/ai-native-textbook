'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface ThemeContextType {
  isLoaded: boolean;
}

const ThemeContext = createContext<ThemeContextType>({ isLoaded: false });

export const useTheme = () => useContext(ThemeContext);

export function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Add font import for better monospace font
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    // Set theme after a small delay for smooth transition
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => {
      clearTimeout(timer);
      if (document.head.contains(link)) {
        document.head.removeChild(link);
      }
    };
  }, []);

  return (
    <ThemeContext.Provider value={{ isLoaded }}>
      <div className={`min-h-screen relative transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        {/* Background overlay with animated gradients */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute -top-1/2 -left-1/2 w-full h-full"
            animate={{
              background: [
                'radial-gradient(circle at 20% 50%, rgba(0, 255, 247, 0.1) 0%, transparent 50%)',
                'radial-gradient(circle at 80% 20%, rgba(255, 0, 208, 0.1) 0%, transparent 50%)',
                'radial-gradient(circle at 40% 80%, rgba(189, 0, 255, 0.1) 0%, transparent 50%)',
              ],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
        </div>

        {/* Main content */}
        <div className="relative z-10">
          {children}
        </div>

        {/* Ambient particles effect */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      </div>
    </ThemeContext.Provider>
  );
}