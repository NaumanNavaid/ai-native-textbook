'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import { MDXProvider } from "../../../components/MDXProvider";
import { ChevronLeft, ChevronRight, BookOpen, Cpu, CircuitBoard } from "lucide-react";

interface Chapter {
  slug: string;
  title: string;
  description: string;
  number: number;
  part: string;
  math?: boolean;
  diagrams?: boolean;
  code?: boolean;
  content: string;
}

interface ChapterPageClientProps {
  chapter: Chapter;
  prevChapter: Chapter | null;
  nextChapter: Chapter | null;
  children: React.ReactNode;
}

export default function ChapterPageClient({ chapter, prevChapter, nextChapter, children }: ChapterPageClientProps) {
  return (
    <MDXProvider>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen"
      >
        {/* Chapter Header with futuristic styling */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12 relative"
        >
          {/* Chapter info with tech labels */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="nm-tech-label">{String(chapter.part).replace(/-/g, ' ').toUpperCase()}</span>
            <span className="nm-tech-label">CHAPTER {chapter.number.toString().padStart(2, '0')}</span>
            {chapter.math && <span className="nm-tech-label">MATH</span>}
            {chapter.diagrams && <span className="nm-tech-label">DIAGRAMS</span>}
            {chapter.code && <span className="nm-tech-label">CODE</span>}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-carbon-black font-mono">
            {chapter.title}
          </h1>

          {/* Decorative elements */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex-1 h-px bg-light-gray"></div>
            <Cpu className="w-8 h-8 text-neon-blue" />
            <div className="flex-1 h-px bg-light-gray"></div>
          </div>

          {/* Description */}
          {chapter.description && (
            <p className="text-xl text-dark-gray font-light max-w-3xl">
              {chapter.description}
            </p>
          )}
        </motion.header>

        {/* Chapter Content with futuristic prose */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="prose prose-invert max-w-none mb-16"
        >
          {children}
        </motion.div>

        {/* Chapter Navigation with futuristic styling */}
        <motion.nav
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative"
        >
          {/* Decorative top border */}
          <div className="h-px w-full bg-light-gray mb-8"></div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {prevChapter ? (
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href={`/chapters/${prevChapter.slug}`}
                  className="group flex items-center space-x-3 p-4 nm-card hover:shadow-lg transition-all duration-300"
                >
                  <ChevronLeft className="w-6 h-6 text-neon-blue group-hover:text-electric-blue transition-colors" />
                  <div className="text-left">
                    <p className="text-sm font-semibold text-neon-blue uppercase tracking-wider font-mono">Previous Chapter</p>
                    <p className="text-lg text-dark-gray group-hover:text-carbon-black transition-colors">{prevChapter.title}</p>
                  </div>
                </Link>
              </motion.div>
            ) : (
              <div />
            )}

            {nextChapter ? (
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href={`/chapters/${nextChapter.slug}`}
                  className="group flex items-center space-x-3 p-4 nm-card hover:shadow-lg transition-all duration-300"
                >
                  <div className="text-right">
                    <p className="text-sm font-semibold text-neon-blue uppercase tracking-wider font-mono">Next Chapter</p>
                    <p className="text-lg text-dark-gray group-hover:text-carbon-black transition-colors">{nextChapter.title}</p>
                  </div>
                  <ChevronRight className="w-6 h-6 text-neon-blue group-hover:text-electric-blue transition-colors" />
                </Link>
              </motion.div>
            ) : (
              <div />
            )}
          </div>
        </motion.nav>

        {/* Back to Chapters with Neo-Machina styling */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/chapters"
              className="group inline-flex items-center space-x-3 px-6 py-3 nm-card hover:shadow-lg transition-all duration-300"
            >
              <BookOpen className="w-5 h-5 text-neon-blue" />
              <span className="text-dark-gray group-hover:text-carbon-black transition-colors font-mono">Back to All Chapters</span>
              <CircuitBoard className="w-5 h-5 text-neon-blue" />
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </MDXProvider>
  );
}