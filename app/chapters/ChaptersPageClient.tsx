'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, FileText, Zap, Cpu, CircuitBoard } from "lucide-react";

interface Chapter {
  slug: string;
  title: string;
  description: string;
  number: number;
  part: string;
  math?: boolean;
  diagrams?: boolean;
  code?: boolean;
}

interface Part {
  name: string;
  chapters: Chapter[];
}

interface ChaptersPageClientProps {
  parts: Part[];
}

export default function ChaptersPageClient({ parts }: ChaptersPageClientProps) {
  return (
    <div className="max-w-none mx-auto px-0">
      {/* Header with Neo-Machina styling */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 sm:mb-12 lg:mb-16 text-center px-4 sm:px-6"
      >
        <div className="inline-flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
          <Cpu className="w-8 h-8 sm:w-10 sm:h-10 text-neon-blue flex-shrink-0" />
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-carbon-black font-mono leading-tight">
            All Chapters
          </h1>
        </div>
        <p className="text-base sm:text-lg lg:text-xl text-dark-gray max-w-2xl sm:max-w-3xl mx-auto px-4">
          Complete guide to Physical AI & Humanoid Robotics
        </p>
      </motion.header>

      {/* Chapters sections */}
      <div className="space-y-12 sm:space-y-16 px-4 sm:px-6">
        {parts.map((part, partIndex) => (
          <motion.section
            key={String(part.name)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: partIndex * 0.1 }}
            className="w-full"
          >
            {/* Part title with Neo-Machina styling */}
            <div className="flex items-center gap-2 sm:gap-4 mb-6 sm:mb-8">
              <div className="flex-1 h-px bg-light-gray"></div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-neon-blue px-3 sm:px-6 font-mono text-center">
                {String(part.name).replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </h2>
              <div className="flex-1 h-px bg-light-gray"></div>
            </div>

            {/* Chapter cards */}
            <div className="grid gap-4 sm:gap-6 w-full">
              {part.chapters.map((chapter, chapterIndex) => (
                <motion.div
                  key={chapter.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: partIndex * 0.1 + chapterIndex * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link
                    href={`/chapters/${chapter.slug}`}
                    className="block nm-card p-4 sm:p-6 hover:shadow-lg group nm-hover-lift w-full"
                  >
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1 sm:gap-2 mb-2 sm:mb-3">
                          <span className="nm-tech-label text-xs">CH {chapter.number}</span>
                          {chapter.math && <span className="nm-tech-label text-xs">MATH</span>}
                          {chapter.diagrams && <span className="nm-tech-label text-xs">DIAGRAMS</span>}
                          {chapter.code && <span className="nm-tech-label text-xs">CODE</span>}
                        </div>
                        <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-carbon-black mb-1 sm:mb-2 group-hover:text-neon-blue transition-colors font-mono leading-tight">
                          {chapter.title}
                        </h3>
                        <p className="text-sm sm:text-base text-dark-gray line-clamp-2 leading-relaxed">
                          {chapter.description}
                        </p>
                      </div>
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-neon-blue group-hover:text-electric-blue transition-colors flex-shrink-0 mt-1"
                      >
                        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                      </motion.div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.section>
        ))}
      </div>

      {/* Quick Navigation with Neo-Machina styling */}
      <motion.footer
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-24"
      >
        <div className="nm-card p-8 nm-blueprint-accent">
          <h3 className="text-xl font-bold text-neon-blue mb-6 flex items-center gap-3 font-mono">
            <CircuitBoard className="w-6 h-6" />
            Quick Navigation
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
            {parts.map((part, index) => (
              <motion.a
                key={String(part.name)}
                href={`#${String(part.name).toLowerCase().replace(/\s+/g, '-')}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-sm text-dark-gray hover:text-neon-blue transition-colors p-2 rounded hover:bg-sky-blue font-mono"
              >
                {String(part.name).replace(/-/g, ' ')}
              </motion.a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/glossary"
                className="flex items-center gap-2 px-4 py-2 nm-card hover:shadow-lg text-neon-blue font-semibold transition-colors font-mono"
              >
                <FileText className="w-4 h-4" />
                Glossary
              </Link>
            </motion.div>
            <span className="text-gray-400">•</span>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/search"
                className="flex items-center gap-2 px-4 py-2 nm-card hover:shadow-lg text-neon-blue font-semibold transition-colors font-mono"
              >
                <Zap className="w-4 h-4" />
                Search
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}