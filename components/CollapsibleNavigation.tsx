"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Home,
  Search,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  FileText,
  Cpu,
  CircuitBoard
} from "lucide-react";

const navigationItems = [
  {
    name: "Home",
    href: "/",
    icon: Home,
  },
  {
    name: "All Chapters",
    href: "/chapters",
    icon: BookOpen,
  },
  {
    name: "Glossary",
    href: "/glossary",
    icon: FileText,
  },
  {
    name: "Search",
    href: "/search",
    icon: Search,
  },
];

const chapters = [
  {
    part: "Part I: Foundations",
    chapters: [
      {
        number: 1,
        title: "What is Physical AI?",
        href: "/chapters/part-1-foundations/chapter-1-what-is-physical-ai"
      },
      {
        number: 2,
        title: "Embodied Intelligence",
        href: "/chapters/part-1-foundations/chapter-2-embodied-intelligence"
      },
      {
        number: 3,
        title: "Sensors, Actuators & Physical Limits",
        href: "/chapters/part-1-foundations/chapter-3-sensors-actuators-physical-limits"
      },
    ],
  },
  {
    part: "Part II: ROS 2",
    chapters: [
      {
        number: 4,
        title: "ROS 2 Fundamentals",
        href: "/chapters/part-2-ros/chapter-4-ros2-fundamentals"
      },
      {
        number: 5,
        title: "Nodes, Topics, Services, Actions",
        href: "/chapters/part-2-ros/chapter-5-nodes-topics-services-actions"
      },
      {
        number: 6,
        title: "URDF & Robot Description",
        href: "/chapters/part-2-ros/chapter-6-urdf-robot-description-tf-trees"
      },
    ],
  },
  {
    part: "Part III: Simulation",
    chapters: [
      {
        number: 7,
        title: "Gazebo Physics Simulation",
        href: "/chapters/part-3-simulation/chapter-7-gazebo-physics-simulation"
      },
      {
        number: 8,
        title: "Unity Robotics Visualization",
        href: "/chapters/part-3-simulation/chapter-8-unity-robotics-visualization"
      },
      {
        number: 9,
        title: "NVIDIA Isaac Synthetic Data",
        href: "/chapters/part-3-simulation/chapter-9-nvidia-isaac-synthetic-data"
      },
      {
        number: 10,
        title: "Physics Simulations",
        href: "/chapters/part-3-simulation/chapter-10-physics-simulations"
      },
      {
        number: 11,
        title: "Isaac Sim Platform",
        href: "/chapters/part-3-simulation/chapter-11-isaac-sim-platform"
      },
      {
        number: 12,
        title: "Digital Twin Development",
        href: "/chapters/part-3-simulation/chapter-12-digital-twin-development"
      },
    ],
  },
  {
    part: "Part IV: Perception",
    chapters: [
      {
        number: 13,
        title: "Computer Vision for Robots",
        href: "/chapters/part-4-perception/chapter-13-computer-vision-robots"
      },
      {
        number: 14,
        title: "Sensor Fusion & State Estimation",
        href: "/chapters/part-4-perception/chapter-14-sensor-fusion-state-estimation"
      },
      {
        number: 15,
        title: "SLAM, VSLAM & Navigation",
        href: "/chapters/part-4-perception/chapter-15-slam-vslam-navigation"
      },
      {
        number: 16,
        title: "Path Planning Algorithms",
        href: "/chapters/part-4-perception/chapter-16-path-planning-algorithms"
      },
    ],
  },
  {
    part: "Part V: Embodied Intelligence",
    chapters: [
      {
        number: 17,
        title: "Vision-Language-Action Models",
        href: "/chapters/part-5-embodied-intelligence/chapter-17-vision-language-action-models"
      },
      {
        number: 18,
        title: "Voice-to-Action Pipelines (Whisper)",
        href: "/chapters/part-5-embodied-intelligence/chapter-18-voice-to-action-pipelines-whisper"
      },
      {
        number: 19,
        title: "Cognitive Planning with GPT",
        href: "/chapters/part-5-embodied-intelligence/chapter-19-cognitive-planning-with-gpt"
      },
      {
        number: 20,
        title: "The Autonomous Humanoid",
        href: "/chapters/part-5-embodied-intelligence/chapter-20-the-autonomous-humanoid"
      },
    ],
  },
];

export function CollapsibleNavigation() {
  const pathname = usePathname();
  const [expandedParts, setExpandedParts] = useState<Set<string>>(new Set(["Part I: Foundations"]));
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const togglePart = (part: string) => {
    const newExpanded = new Set(expandedParts);
    if (newExpanded.has(part)) {
      newExpanded.delete(part);
    } else {
      newExpanded.add(part);
    }
    setExpandedParts(newExpanded);
  };

  const toggleMobile = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  return (
    <>
      {/* Mobile menu button with Neo-Machina styling - Always visible on mobile */}
      <motion.button
        onClick={toggleMobile}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-white border-2 border-neon-blue rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200"
      >
        <AnimatePresence mode="wait">
          {isMobileOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="h-6 w-6 text-gray-600" />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Menu className="h-6 w-6 text-neon-blue" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Sidebar with Neo-Machina theme - Full-screen overlay on mobile, static on desktop */}
      <aside className={`
        fixed lg:relative lg:flex lg:flex-col inset-y-0 left-0 z-50 bg-gray-100 border-r border-gray-300
        transform transition-transform duration-300 ease-in-out
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
        w-screen lg:w-72 xl:w-80 lg:flex-shrink-0
        h-full
        ${isMobileOpen ? 'block' : 'lg:block hidden'}
      `}>
        {/* Animated Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 border-b border-gray-300 relative overflow-hidden"
        >
          {/* Neon indicator bar */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-neon-blue shadow-[0_0_20px_rgba(0,217,255,0.3)]"></div>

          <div className="relative flex items-center space-x-3 group cursor-pointer" onClick={() => setIsMobileOpen(false)}>
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Cpu className="h-8 w-8 text-neon-blue" />
            </motion.div>
            <div>
              <span className="font-bold text-xl text-carbon-black font-mono">
                Physical AI
              </span>
              <div className="text-xs text-gray-500 font-mono">Robotics Textbook</div>
            </div>
          </div>
        </motion.div>

        {/* Navigation */}
        <nav className="p-4 space-y-4">
          {/* Main nav items - hidden on home page */}
          {pathname !== "/" && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-2"
            >
              {navigationItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={`
                        group flex items-center space-x-4 px-6 py-4 rounded-lg transition-all duration-300 relative
                        ${isActive
                          ? 'bg-neon-blue/20 border border-neon-blue'
                          : 'hover:bg-white hover:shadow-sm'
                        }
                      `}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute left-0 top-0 bottom-0 w-1 bg-neon-blue shadow-[0_0_20px_rgba(0,217,255,0.5)]"
                          initial={false}
                        />
                      )}
                      <Icon className={`h-6 w-6 transition-colors flex-shrink-0 ${
                        isActive ? 'text-neon-blue' : 'text-gray-600 group-hover:text-neon-blue'
                      }`} />
                      <span className={`font-medium transition-colors text-base font-mono ${
                        isActive ? 'text-neon-blue' : 'text-gray-700 group-hover:text-carbon-black'
                      }`}>
                        {item.name}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          {/* Chapters - hidden on home page */}
          {pathname !== "/" && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-3 mt-6"
            >
              {chapters.map((part, partIndex) => (
                <motion.div
                  key={part.part}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + partIndex * 0.05 }}
                  className="relative"
                >
                  <motion.button
                    onClick={() => togglePart(part.part)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-between px-6 py-4 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:shadow-sm transition-all duration-300 group"
                  >
                    <span className="text-sm font-semibold text-neon-blue uppercase tracking-wider font-mono">
                      {part.part}
                    </span>
                    <motion.div
                      animate={{ rotate: expandedParts.has(part.part) ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="h-4 w-4 text-gray-500 group-hover:text-neon-blue transition-colors" />
                    </motion.div>
                  </motion.button>

                  <AnimatePresence>
                    {expandedParts.has(part.part) && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="ml-2 mt-2 space-y-1 overflow-hidden"
                      >
                        {part.chapters.map((chapter) => {
                          const isActive = pathname === chapter.href;
                          return (
                            <motion.div
                              key={chapter.number}
                              initial={{ x: -20, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              transition={{ delay: 0.05 }}
                            >
                              <Link
                                href={chapter.href}
                                onClick={() => setIsMobileOpen(false)}
                                className={`
                                  block px-6 py-3 text-sm rounded-md transition-all duration-300 relative overflow-hidden pl-8
                                  ${isActive
                                    ? 'bg-neon-blue/10 text-neon-blue font-semibold'
                                    : 'text-gray-600 hover:text-carbon-black hover:bg-white hover:shadow-sm'
                                  }
                                `}
                              >
                                <span className="relative z-10 leading-relaxed font-mono">
                                  {chapter.number}. {chapter.title}
                                </span>
                                {isActive && (
                                  <motion.div
                                    layoutId="activeChapter"
                                    className="absolute left-0 top-0 bottom-0 w-1 bg-neon-blue shadow-[0_0_20px_rgba(0,217,255,0.5)]"
                                    initial={false}
                                  />
                                )}
                              </Link>
                            </motion.div>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
          )}
        </nav>

        {/* Footer with Neo-Machina styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-auto p-4 border-t border-gray-300 lg:absolute lg:bottom-0 lg:left-0 lg:right-0"
        >
        </motion.div>
      </aside>

      {/* Mobile backdrop with blur effect */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-md z-40"
            onClick={toggleMobile}
          />
        )}
      </AnimatePresence>
    </>
  );
}