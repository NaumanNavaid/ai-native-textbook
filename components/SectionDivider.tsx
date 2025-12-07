"use client";

import { motion } from "framer-motion";
import { BlueprintIcon } from "./RoboticsIcons";

interface SectionDividerProps {
  title?: string;
  className?: string;
}

export function SectionDivider({ title, className = "" }: SectionDividerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`relative py-8 ${className}`}
    >
      {/* Line */}
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-light-gray"></div>
      </div>

      {/* Content */}
      <div className="relative flex justify-center items-center">
        <div className="bg-off-white px-4 flex items-center gap-3">
          {title ? (
            <>
              <BlueprintIcon className="w-4 h-4 text-neon-blue opacity-50" />
              <span className="text-sm font-mono text-dark-gray font-semibold uppercase tracking-wider">
                {title}
              </span>
              <BlueprintIcon className="w-4 h-4 text-neon-blue opacity-50" />
            </>
          ) : (
            <div className="flex gap-2">
              <div className="w-2 h-2 bg-neon-blue rounded-full"></div>
              <div className="w-2 h-2 bg-neon-blue rounded-full opacity-60"></div>
              <div className="w-2 h-2 bg-neon-blue rounded-full opacity-30"></div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}