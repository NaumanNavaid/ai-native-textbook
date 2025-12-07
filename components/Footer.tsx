"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Github,
  Twitter,
  Linkedin,
  Mail,
  BookOpen,
  Cpu,
  Zap,
  Shield,
  Award,
  Users,
  ExternalLink,
  ChevronRight
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Resources",
      links: [
        { name: "All Chapters", href: "/chapters" },
        { name: "Glossary", href: "/glossary" },
        { name: "Search", href: "/search" },
        { name: "API Documentation", href: "/docs" },
        { name: "GitHub Repository", href: "https://github.com/snn-studio/physical-ai-textbook" },
      ]
    },
    {
      title: "Learning Paths",
      links: [
        { name: "Beginner Track", href: "/beginner" },
        { name: "Advanced Robotics", href: "/advanced" },
        { name: "AI Integration", href: "/ai-integration" },
        { name: "Certification", href: "/certification" },
      ]
    },
    {
      title: "Community",
      links: [
        { name: "Discord Server", href: "https://discord.gg/snn-studio" },
        { name: "Forums", href: "https://community.snn.studio" },
        { name: "Contributing", href: "/contributing" },
        { name: "Code of Conduct", href: "/code-of-conduct" },
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "License", href: "/license" },
        { name: "Cookie Policy", href: "/cookies" },
      ]
    }
  ];

  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/snn-studio",
      icon: Github,
      color: "hover:text-gray-900"
    },
    {
      name: "Twitter",
      href: "https://twitter.com/snnstudio",
      icon: Twitter,
      color: "hover:text-blue-400"
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/company/snn-studio",
      icon: Linkedin,
      color: "hover:text-blue-700"
    },
    {
      name: "Email",
      href: "mailto:contact@snn.studio",
      icon: Mail,
      color: "hover:text-neon-blue"
    }
  ];

  return (
    <footer className="bg-carbon-black text-white border-t border-gray-800">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full overflow-hidden">
        {/* Top Section with Branding */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center space-x-3 mb-6"
            >
              <div className="w-12 h-12 bg-neon-blue rounded-xl flex items-center justify-center">
                <Cpu className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white font-mono">Physical AI</h3>
                <p className="text-sm text-gray-400 font-mono">A Publication by SNN Studio</p>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-gray-300 leading-relaxed mb-6 max-w-md"
            >
              Master Physical AI and Humanoid Robotics with our comprehensive, AI-native engineering textbook.
              Built for engineers, researchers, and innovators shaping the future of robotics.
            </motion.p>

            {/* Key Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap gap-4 mb-6"
            >
              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Zap className="w-4 h-4 text-neon-blue" />
                <span>AI-Powered</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Shield className="w-4 h-4 text-neon-blue" />
                <span>Open Source</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Award className="w-4 h-4 text-neon-blue" />
                <span>Expert-Led</span>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Link
                href="/chapters"
                className="inline-flex items-center space-x-3 px-6 py-3 bg-neon-blue text-white rounded-xl font-semibold hover:bg-electric-blue transition-all duration-300 transform hover:scale-105 font-mono"
              >
                <BookOpen className="w-5 h-5" />
                Start Learning Now
                <ChevronRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>

          {/* Stats Column */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-2 gap-6"
            >
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <div className="flex items-center justify-between mb-2">
                  <BookOpen className="w-8 h-8 text-neon-blue" />
                  <span className="text-3xl font-bold text-white font-mono">20</span>
                </div>
                <p className="text-sm text-gray-400">Comprehensive Chapters</p>
              </div>
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <div className="flex items-center justify-between mb-2">
                  <Users className="w-8 h-8 text-neon-blue" />
                  <span className="text-3xl font-bold text-white font-mono">10K+</span>
                </div>
                <p className="text-sm text-gray-400">Active Learners</p>
              </div>
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <div className="flex items-center justify-between mb-2">
                  <Github className="w-8 h-8 text-neon-blue" />
                  <span className="text-3xl font-bold text-white font-mono">50+</span>
                </div>
                <p className="text-sm text-gray-400">Code Examples</p>
              </div>
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <div className="flex items-center justify-between mb-2">
                  <Zap className="w-8 h-8 text-neon-blue" />
                  <span className="text-3xl font-bold text-white font-mono">24/7</span>
                </div>
                <p className="text-sm text-gray-400">AI Support</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Links Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-12">
          {footerLinks.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * sectionIndex }}
            >
              <h4 className="text-lg font-semibold text-white mb-4 font-mono">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-neon-blue transition-colors duration-200 flex items-center space-x-1 group"
                    >
                      {link.name}
                      {link.href.startsWith('http') && (
                        <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="border-t border-gray-800 pt-8 mb-8"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-xl font-semibold text-white mb-3 font-mono">
              Stay Updated
            </h4>
            <p className="text-gray-400 mb-6">
              Get the latest updates on Physical AI and robotics education delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-blue focus:border-transparent font-mono"
              />
              <button className="px-6 py-3 bg-neon-blue text-white rounded-lg font-semibold hover:bg-electric-blue transition-all duration-300 font-mono">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-sm text-gray-400 text-center md:text-left"
            >
              <p className="font-mono">
                © {currentYear} SNN Studio. All rights reserved.
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Built with passion for the future of Physical AI
              </p>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center space-x-6"
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`text-gray-400 transition-colors duration-200 ${social.color}`}
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* SNN Studio Branding Bar */}
      <div className="bg-gradient-to-r from-neon-blue/20 to-electric-blue/20 border-t border-gray-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-2">
            <span className="text-xs text-gray-400 font-mono">Published by</span>
            <span className="text-sm font-bold text-neon-blue font-mono">SNN Studio</span>
            <span className="text-gray-500">•</span>
            <span className="text-xs text-gray-500">Empowering Physical AI Education</span>
          </div>
        </div>
      </div>
    </footer>
  );
}