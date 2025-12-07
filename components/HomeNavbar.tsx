"use client";

import Link from "next/link";
import { Sparkles, BookOpen, Menu, X, Cpu, Zap } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function HomeNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-light-gray shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo with animation */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="flex items-center space-x-3 group">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Cpu className="w-9 h-9 text-neon-blue" />
              </motion.div>
              <div>
                <span className="text-xl font-bold text-carbon-black font-mono">
                  Physical AI
                </span>
                <div className="text-xs text-gray-400 font-mono">Robotics Textbook</div>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden md:flex items-center space-x-8"
          >
            <Link
              href="/"
              className="text-dark-gray hover:text-neon-blue transition-colors font-mono"
            >
              Home
            </Link>
            <Link
              href="/chapters"
              className="text-dark-gray hover:text-neon-blue transition-colors font-mono"
            >
              Chapters
            </Link>
            <Link
              href="/glossary"
              className="text-dark-gray hover:text-neon-blue transition-colors font-mono"
            >
              Glossary
            </Link>
            <Link
              href="/search"
              className="text-dark-gray hover:text-neon-blue transition-colors font-mono"
            >
              Search
            </Link>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/chapters"
                className="flex items-center space-x-2 px-4 py-2 nm-card hover:shadow-lg group nm-hover-lift"
              >
                <Zap className="w-4 h-4 text-neon-blue" />
                <span className="text-carbon-black group-hover:text-neon-blue font-medium font-mono">Start Learning</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Mobile menu button */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:hidden"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 nm-card"
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6 text-gray-600" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6 text-neon-blue" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>
        </div>

        {/* Mobile Navigation with slide animation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden bg-white border-t border-light-gray"
            >
              <div className="py-4 space-y-2">
                {[
                  { href: "/", label: "Home" },
                  { href: "/chapters", label: "Chapters" },
                  { href: "/glossary", label: "Glossary" },
                  { href: "/search", label: "Search" },
                ].map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -50, opacity: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      className="block px-4 py-3 hover:bg-sky-blue transition-colors mb-2"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span className="text-dark-gray hover:text-neon-blue transition-colors font-mono">{item.label}</span>
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -50, opacity: 0 }}
                  transition={{ delay: 0.2 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link
                    href="/chapters"
                    className="flex items-center justify-center space-x-2 px-4 py-3 nm-card hover:shadow-lg"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Sparkles className="w-4 h-4 text-neon-blue" />
                    <span className="text-carbon-black font-medium font-mono">Start Learning</span>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}