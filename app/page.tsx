"use client";

import Link from "next/link";
import {
  BookOpen,
  Cpu,
  Bot,
  Sparkles,
  ArrowRight,
  Brain,
  Zap,
  Target,
  Code2,
  PlayCircle,
  Users,
  TrendingUp
} from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5 }
  };

  const features = [
    {
      icon: Brain,
      title: "AI-Native Learning",
      description: "Integrated GPT, Whisper, and vision models throughout the curriculum for an immersive educational experience",
      gradient: "from-purple-600 to-pink-600"
    },
    {
      icon: Code2,
      title: "Interactive Code Labs",
      description: "Hands-on programming exercises with real-time feedback and AI-powered code assistance",
      gradient: "from-blue-600 to-cyan-600"
    },
    {
      icon: Zap,
      title: "Real-World Projects",
      description: "Build actual humanoid robots with step-by-step guidance and industry-standard tools",
      gradient: "from-orange-600 to-red-600"
    },
    {
      icon: Target,
      title: "Expert-Led Content",
      description: "Curated by leading researchers in robotics and artificial intelligence",
      gradient: "from-green-600 to-teal-600"
    },
  ];

  const stats = [
    { number: "20", label: "Comprehensive Chapters", icon: BookOpen },
    { number: "50+", label: "Code Examples", icon: Code2 },
    { number: "100+", label: "Interactive Exercises", icon: PlayCircle },
    { number: "∞", label: "AI Assistance", icon: Sparkles },
  ];

  const parts = [
    {
      number: "I",
      title: "Foundations",
      chapters: "4 chapters",
      description: "Mathematical foundations, kinematics, dynamics, and control theory",
      color: "from-purple-500 to-purple-600",
      icon: "🧠"
    },
    {
      number: "II",
      title: "Humanoid Design",
      chapters: "5 chapters",
      description: "Bipedal locomotion, joint design, balance, manipulation, and materials",
      color: "from-blue-500 to-blue-600",
      icon: "🤖"
    },
    {
      number: "III",
      title: "Simulation",
      chapters: "6 chapters",
      description: "Physics simulations, Isaac Sim, and digital twin development",
      color: "from-cyan-500 to-cyan-600",
      icon: "🌐"
    },
    {
      number: "IV",
      title: "Perception",
      chapters: "4 chapters",
      description: "Computer vision, sensor fusion, SLAM, and path planning",
      color: "from-green-500 to-green-600",
      icon: "👁️"
    },
    {
      number: "V",
      title: "Embodied AI",
      chapters: "4 chapters",
      description: "VLA models, voice control, cognitive planning, and autonomous systems",
      color: "from-orange-500 to-orange-600",
      icon: "🚀"
    },
  ];

  return (
    <div className="min-h-screen bg-off-white relative overflow-hidden">
      {/* Blueprint Grid Background */}
      <div className="fixed inset-0 nm-blueprint-grid"></div>

      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 px-6 py-3 nm-card mb-8 nm-hover-lift"
          >
            <Sparkles className="w-5 h-5 text-neon-blue" />
            <span className="text-sm font-semibold text-neon-blue uppercase tracking-wider font-mono">AI-Native Engineering Textbook</span>
          </motion.div>

          <motion.h1
            {...fadeInUp}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
          >
            <span className="text-carbon-black font-mono">
              Physical AI
            </span>
            <br />
            <span className="text-carbon-black font-mono">
              & Humanoid Robotics
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-dark-gray mb-8 max-w-4xl mx-auto leading-relaxed"
          >
            Master the future of robotics with our comprehensive, AI-powered learning platform.
            From mathematical foundations to autonomous humanoid systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/chapters"
                className="group relative px-8 py-4 nm-card hover:shadow-lg text-carbon-black font-semibold flex items-center nm-hover-lift"
              >
                <Zap className="mr-2 w-5 h-5 text-neon-blue" />
                Start Learning
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/chapters"
                className="group px-8 py-4 nm-card hover:shadow-lg text-dark-gray font-semibold flex items-center nm-hover-lift"
              >
                <BookOpen className="mr-2 w-5 h-5 text-neon-blue" />
                View Chapters
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="nm-card p-6 nm-hover-lift"
              >
                <div className="flex items-center justify-center mb-3">
                  <stat.icon className="w-8 h-8 text-neon-blue" />
                </div>
                <div className="text-2xl font-bold text-carbon-black mb-1 font-mono">{stat.number}</div>
                <div className="text-sm text-dark-gray">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-carbon-black font-mono">
              Why Choose This Platform?
            </h2>
            <p className="text-xl text-dark-gray max-w-3xl mx-auto">
              Experience the future of education with AI-powered learning at every step
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -5 }}
                className="relative h-full"
              >
                <div className="nm-card p-6 h-full hover:shadow-lg transition-all duration-300 nm-hover-lift">
                  <div className="w-12 h-12 rounded-xl bg-sky-blue flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-neon-blue" />
                  </div>
                  <h3 className="text-lg font-bold text-carbon-black mb-2 font-mono">{feature.title}</h3>
                  <p className="text-dark-gray text-sm leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-carbon-black font-mono">
              Your Learning Journey
            </h2>
            <p className="text-xl text-dark-gray max-w-3xl mx-auto">
              Five comprehensive parts covering everything from basics to advanced topics
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-light-gray -translate-y-1/2"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative">
              {parts.map((part, index) => (
                <div key={part.number} className="relative group">
                  {/* Connection Dot */}
                  <div className="hidden lg:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full border-4 border-neon-blue"></div>

                  <div className="nm-card p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 h-full nm-hover-lift">
                    <div className="w-12 h-12 rounded-xl bg-sky-blue flex items-center justify-center text-2xl mb-4">
                      {part.icon}
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-lg font-bold text-neon-blue font-mono">Part {part.number}</span>
                    </div>
                    <h3 className="text-xl font-bold text-carbon-black mb-2 font-mono">{part.title}</h3>
                    <p className="text-sm text-neon-blue mb-3 font-semibold">{part.chapters}</p>
                    <p className="text-sm text-dark-gray leading-relaxed">{part.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="nm-card p-8 md:p-12 text-center nm-blueprint-accent">
            <div className="mb-8">
              <Users className="w-16 h-16 mx-auto mb-4 text-neon-blue" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-carbon-black font-mono">Join Our Learning Community</h2>
              <p className="text-xl text-dark-gray max-w-2xl mx-auto mb-8">
                Connect with thousands of learners, get help from AI tutors, and collaborate on projects
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/chapters"
                className="px-8 py-3 bg-neon-blue text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300 font-mono"
              >
                Start Free Trial
              </Link>
              <Link
                href="/glossary"
                className="px-8 py-3 nm-card hover:shadow-lg text-neon-blue font-semibold rounded-xl transition-all duration-300 font-mono"
              >
                Browse Glossary
              </Link>
            </div>

            <div className="mt-12 flex justify-center gap-8">
              <div className="text-center">
                <TrendingUp className="w-8 h-8 mx-auto mb-2 text-neon-blue" />
                <div className="text-2xl font-bold text-carbon-black font-mono">10K+</div>
                <div className="text-dark-gray">Active Learners</div>
              </div>
              <div className="text-center">
                <BookOpen className="w-8 h-8 mx-auto mb-2 text-neon-blue" />
                <div className="text-2xl font-bold text-carbon-black font-mono">500+</div>
                <div className="text-dark-gray">Exercises Completed</div>
              </div>
              <div className="text-center">
                <Sparkles className="w-8 h-8 mx-auto mb-2 text-neon-blue" />
                <div className="text-2xl font-bold text-carbon-black font-mono">24/7</div>
                <div className="text-dark-gray">AI Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-carbon-black font-mono">
            Ready to Build the Future?
          </h2>
          <p className="text-xl text-dark-gray mb-8">
            Start your journey into Physical AI and Humanoid Robotics today.
            No prior experience required – just curiosity and passion.
          </p>
          <Link
            href="/chapters"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-neon-blue text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-mono"
          >
            Get Started Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <p className="mt-6 text-sm text-gray-400">
            Free to start • No credit card required • Cancel anytime
          </p>
        </div>
      </section>

      </div>
  );
}