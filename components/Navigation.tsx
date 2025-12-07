"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Home, Search, Settings } from "lucide-react";

const navigation = [
  {
    name: "Home",
    href: "/",
    icon: Home,
  },
  {
    name: "Table of Contents",
    href: "/contents",
    icon: BookOpen,
  },
  {
    name: "Search",
    href: "/search",
    icon: Search,
  },
];

const chapters = [
  {
    part: "Foundations",
    chapters: [
      { number: 1, title: "Introduction to Physical AI", href: "/chapters/part-1-foundations/chapter-1-introduction" },
      { number: 2, title: "Mathematical Foundations", href: "/chapters/part-1-foundations/chapter-2-mathematical-foundations" },
      { number: 3, title: "Robot Kinematics", href: "/chapters/part-1-foundations/chapter-3-robot-kinematics" },
      { number: 4, title: "Dynamics and Control", href: "/chapters/part-1-foundations/chapter-4-dynamics-and-control" },
    ],
  },
  {
    part: "Humanoid Design & Mechanics",
    chapters: [
      { number: 5, title: "Bipedal Locomotion", href: "/chapters/part-2-design/chapter-5-bipedal-locomotion" },
      { number: 6, title: "Joint Design and Actuators", href: "/chapters/part-2-design/chapter-6-joint-design-actuators" },
      { number: 7, title: "Balance and Stability", href: "/chapters/part-2-design/chapter-7-balance-stability" },
      { number: 8, title: "Humanoid Manipulation", href: "/chapters/part-2-design/chapter-8-humanoid-manipulation" },
      { number: 9, title: "Materials and Manufacturing", href: "/chapters/part-2-design/chapter-9-materials-manufacturing" },
    ],
  },
  {
    part: "Simulation & Digital Twins",
    chapters: [
      { number: 10, title: "Physics Simulations", href: "/chapters/part-3-simulation/chapter-10-physics-simulations" },
      { number: 11, title: "Isaac Sim Platform", href: "/chapters/part-3-simulation/chapter-11-isaac-sim-platform" },
      { number: 12, title: "Digital Twin Development", href: "/chapters/part-3-simulation/chapter-12-digital-twin-development" },
    ],
  },
  {
    part: "Perception & Navigation",
    chapters: [
      { number: 13, title: "Computer Vision for Robots", href: "/chapters/part-4-perception/chapter-13-computer-vision-robots" },
      { number: 14, title: "Sensor Fusion", href: "/chapters/part-4-perception/chapter-14-sensor-fusion-state-estimation" },
      { number: 15, title: "SLAM and Navigation", href: "/chapters/part-4-perception/chapter-15-slam-vslam-navigation" },
      { number: 16, title: "Path Planning Algorithms", href: "/chapters/part-4-perception/chapter-16-path-planning-algorithms" },
    ],
  },
  {
    part: "Embodied Intelligence",
    chapters: [
      { number: 17, title: "Vision-Language-Action Models", href: "/chapters/part-5-embodied-intelligence/chapter-17-vision-language-action-models" },
      { number: 18, title: "Voice-to-Action Pipelines", href: "/chapters/part-5-embodied-intelligence/chapter-18-voice-to-action-pipelines-whisper" },
      { number: 19, title: "Cognitive Planning with GPT", href: "/chapters/part-5-embodied-intelligence/chapter-19-cognitive-planning-with-gpt" },
      { number: 20, title: "The Autonomous Humanoid", href: "/chapters/part-5-embodied-intelligence/chapter-20-the-autonomous-humanoid" },
    ],
  },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="w-64 overflow-y-auto">
      <div className="mb-6 pb-4 border-b">
        <Link href="/" className="flex items-center space-x-2">
          <BookOpen className="h-6 w-6" style={{ color: "var(--color-primary)" }} />
          <span className="font-bold text-lg">Physical AI</span>
        </Link>
      </div>

      <div className="space-y-6">
        {/* Main Navigation */}
        <div>
          <h3 className="text-sm font-semibold mb-2" style={{ color: "var(--color-muted-foreground)" }}>Navigation</h3>
          <div className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`nav-link flex items-center space-x-2 px-2 py-1 rounded-md text-sm transition-colors ${
                    pathname === item.href ? "active" : ""
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Chapters */}
        {chapters.map((part) => (
          <div key={part.part}>
            <h3 className="text-sm font-semibold mb-2" style={{ color: "var(--color-muted-foreground)" }}>
              {part.part}
            </h3>
            <div className="space-y-1">
              {part.chapters.map((chapter) => (
                <Link
                  key={chapter.number}
                  href={chapter.href}
                  className={`nav-link block px-2 py-1 rounded-md text-sm transition-colors ${
                    pathname === chapter.href ? "active" : ""
                  }`}
                >
                  {chapter.number}. {chapter.title}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </nav>
  );
}