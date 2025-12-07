"use client";

import { useState, useMemo } from "react";
import { Book, Search, ExternalLink } from "lucide-react";

interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
  relatedTerms?: string[];
  chapterReference?: string;
}

const glossaryData: GlossaryTerm[] = [
  {
    term: "Actuator",
    definition: "A device that converts energy (typically electrical, hydraulic, or pneumatic) into motion. In robotics, actuators are used to move joints, wheels, or other mechanical components.",
    category: "Hardware",
    relatedTerms: ["Sensor", "Servo Motor", "DC Motor"],
    chapterReference: "chapter-3-sensors-actuators-physical-limits"
  },
  {
    term: "Artificial Intelligence (AI)",
    definition: "The simulation of human intelligence processes by machines, especially computer systems. These processes include learning, reasoning, and self-correction.",
    category: "AI/ML",
    relatedTerms: ["Machine Learning", "Deep Learning", "Neural Network"],
    chapterReference: "chapter-1-what-is-physical-ai"
  },
  {
    term: "Autonomous Robot",
    definition: "A robot that can perform tasks with a high degree of autonomy, without direct human control. It can sense its environment, make decisions, and act on those decisions.",
    category: "Robotics",
    relatedTerms: ["Humanoid Robot", "Reactive Control", "Deliberative Planning"],
    chapterReference: "chapter-20-the-autonomous-humanoid"
  },
  {
    term: "Bipedal Locomotion",
    definition: "The ability of a robot to walk on two legs, similar to human walking. This involves complex coordination of balance, gait, and joint movements.",
    category: "Locomotion",
    relatedTerms: ["Gait", "Balance", "Zero Moment Point (ZMP)"],
    chapterReference: "chapter-5-bipedal-locomotion"
  },
  {
    term: "Computer Vision",
    definition: "The field that deals with how computers can gain high-level understanding from digital images or videos. In robotics, it enables robots to see, interpret, and understand visual information.",
    category: "Perception",
    relatedTerms: ["Object Detection", "Image Processing", "Feature Extraction"],
    chapterReference: "chapter-13-computer-vision-robots"
  },
  {
    term: "Digital Twin",
    definition: "A virtual representation of a physical asset or system that enables understanding, learning, and reasoning about the physical counterpart through simulation and analysis.",
    category: "Simulation",
    relatedTerms: ["Simulation", "IoT", "Predictive Maintenance"],
    chapterReference: "chapter-12-digital-twin-development"
  },
  {
    term: "Embodied Intelligence",
    definition: "The integration of AI systems with physical bodies that can interact with the real world through sensors and actuators. It represents the embodiment of cognitive processes in physical form.",
    category: "AI/Robotics",
    relatedTerms: ["Physical AI", "VLA Models", "Embodiment"],
    chapterReference: "chapter-2-embodied-intelligence"
  },
  {
    term: "Forward Kinematics",
    definition: "The calculation of the position and orientation of a robot's end-effector based on the joint angles. It's used to determine where the robot's tool is in space.",
    category: "Kinematics",
    relatedTerms: ["Inverse Kinematics", "Joint Angles", "End-Effector"],
    chapterReference: "chapter-4-kinematics-dynamics-control"
  },
  {
    term: "Gazebo",
    definition: "An open-source 3D robotics simulator that provides physics simulation, 3D visualization, and sensor simulation for robot development and testing.",
    category: "Simulation",
    relatedTerms: ["Physics Engine", "URDF", "ROS"],
    chapterReference: "chapter-7-gazebo-physics-simulation"
  },
  {
    term: "GPT (Generative Pre-trained Transformer)",
    definition: "A large language model architecture that uses transformer networks to generate human-like text. In robotics, GPT can be used for task planning, instruction understanding, and human-robot interaction.",
    category: "AI/ML",
    relatedTerms: ["Transformer", "Language Model", "Cognitive Planning"],
    chapterReference: "chapter-19-cognitive-planning-with-gpt"
  },
  {
    term: "Humanoid Robot",
    definition: "A robot designed to resemble the human body in shape and capabilities, typically with a torso, head, two arms, and two legs.",
    category: "Robotics",
    relatedTerms: ["Bipedal Locomotion", "Manipulation", "Social Robotics"],
    chapterReference: "chapter-20-the-autonomous-humanoid"
  },
  {
    term: "Inverse Kinematics",
    definition: "The calculation of joint angles needed to place a robot's end-effector at a desired position and orientation. This is essential for robot motion planning.",
    category: "Kinematics",
    relatedTerms: ["Forward Kinematics", "Jacobians", "Motion Planning"],
    chapterReference: "chapter-4-kinematics-dynamics-control"
  },
  {
    term: "Isaac Sim",
    definition: "NVIDIA's robotics simulation platform built on Unreal Engine. It provides realistic physics simulation, rendering, and tools for developing and testing AI-powered robots.",
    category: "Simulation",
    relatedTerms: ["Digital Twin", "Synthetic Data", "Reinforcement Learning"],
    chapterReference: "chapter-11-isaac-sim-platform"
  },
  {
    term: "Kinematics",
    definition: "The study of motion without considering forces. In robotics, it involves calculating the position, velocity, and acceleration of robot parts over time.",
    category: "Mathematics",
    relatedTerms: ["Forward Kinematics", "Inverse Kinematics", "Dynamics"],
    chapterReference: "chapter-4-kinematics-dynamics-control"
  },
  {
    term: "Machine Learning",
    definition: "A subset of AI that enables systems to learn and improve from experience without being explicitly programmed. Common approaches include supervised, unsupervised, and reinforcement learning.",
    category: "AI/ML",
    relatedTerms: ["Deep Learning", "Neural Network", "Training"],
    chapterReference: "chapter-1-what-is-physical-ai"
  },
  {
    term: "Node",
    definition: "A computational unit in ROS 2 that performs processing. Nodes communicate with each other using topics, services, and actions.",
    category: "ROS",
    relatedTerms: ["ROS 2", "Topic", "Service"],
    chapterReference: "chapter-4-ros2-fundamentals"
  },
  {
    term: "Physical AI",
    definition: "The integration of artificial intelligence with physical systems that can interact with the real world, combining perception, cognition, and action in embodied form.",
    category: "AI/Robotics",
    relatedTerms: ["Embodied Intelligence", "Humanoid Robot", "VLA"],
    chapterReference: "chapter-1-what-is-physical-ai"
  },
  {
    term: "Reinforcement Learning",
    definition: "A type of machine learning where an agent learns to make decisions by taking actions in an environment to maximize a cumulative reward.",
    category: "AI/ML",
    relatedTerms: ["Q-Learning", "Policy Gradient", "Reward Function"],
    chapterReference: "chapter-2-embodied-intelligence"
  },
  {
    term: "Robot Operating System (ROS)",
    definition: "An open-source framework for writing robot software. It provides hardware abstraction, device drivers, libraries, visualizers, message-passing, package management, and more.",
    category: "Software",
    relatedTerms: ["ROS 2", "Node", "Topic"],
    chapterReference: "chapter-4-ros2-fundamentals"
  },
  {
    term: "Sensor",
    definition: "A device that detects or measures a physical property and records, indicates, or otherwise responds to it. In robotics, sensors provide information about the robot's environment and internal state.",
    category: "Hardware",
    relatedTerms: ["Actuator", "Vision Sensor", "IMU"],
    chapterReference: "chapter-3-sensors-actuators-physical-limits"
  },
  {
    term: "SLAM (Simultaneous Localization and Mapping)",
    definition: "The computational problem of constructing or updating a map of an unknown environment while simultaneously keeping track of an agent's location within it.",
    category: "Navigation",
    relatedTerms: ["Kalman Filter", "Occupancy Grid", "Particle Filter"],
    chapterReference: "chapter-15-slam-vslam-navigation"
  },
  {
    term: "Transform (TF)",
    definition: "In ROS, the transform library keeps track of coordinate frames over time. It maintains the relationship between all coordinate frames in a system.",
    category: "ROS",
    relatedTerms: ["URDF", "Coordinate Frame", "ROS 2"],
    chapterReference: "chapter-6-urdf-robot-description-tf-trees"
  },
  {
    term: "Unified Robot Description Format (URDF)",
    definition: "An XML format for representing a robot model. It defines the robot's links, joints, and other physical properties.",
    category: "Software",
    relatedTerms: ["ROS", "Transform (TF)", "Visual"],
    chapterReference: "chapter-6-urdf-robot-description-tf-trees"
  },
  {
    term: "Vision-Language-Action (VLA) Model",
    definition: "A type of AI model that can process visual information, understand language instructions, and generate appropriate actions for robotic tasks.",
    category: "AI/ML",
    relatedTerms: ["Multimodal Learning", "Robotics", "GPT"],
    chapterReference: "chapter-17-vision-language-action-models"
  },
  {
    term: "Whisper",
    definition: "OpenAI's automatic speech recognition system that can transcribe speech in multiple languages. It can be used for voice control of robots.",
    category: "AI/ML",
    relatedTerms: ["Speech Recognition", "Voice Control", "ASR"],
    chapterReference: "chapter-18-voice-to-action-pipelines-whisper"
  },
  {
    term: "Zero Moment Point (ZMP)",
    definition: "A point on the ground where the total moment of all forces acting on the robot equals zero. Maintaining the ZMP within the support polygon is crucial for bipedal robot stability.",
    category: "Locomotion",
    relatedTerms: ["Bipedal Locomotion", "Balance", "Center of Mass"],
    chapterReference: "chapter-5-bipedal-locomotion"
  }
];

export default function GlossaryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const cats = ["All", ...Array.from(new Set(glossaryData.map(term => term.category)))];
    return cats;
  }, []);

  const filteredTerms = useMemo(() => {
    let filtered = glossaryData;

    if (selectedCategory !== "All") {
      filtered = filtered.filter(term => term.category === selectedCategory);
    }

    if (searchTerm) {
      const query = searchTerm.toLowerCase();
      filtered = filtered.filter(term =>
        term.term.toLowerCase().includes(query) ||
        term.definition.toLowerCase().includes(query)
      );
    }

    return filtered.sort((a, b) => a.term.localeCompare(b.term));
  }, [searchTerm, selectedCategory]);

  const highlightedText = (text: string, highlight: string) => {
    if (!highlight) return text;
    const regex = new RegExp(`(${highlight})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? (
        <mark key={i} className="bg-sky-blue text-neon-blue px-0.5 rounded font-mono">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="max-w-none mx-auto px-0">
      <header className="mb-6 sm:mb-8 px-4 sm:px-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-carbon-black mb-3 sm:mb-4 font-mono leading-tight">
          Glossary
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-dark-gray px-0">
          Key terms and concepts in Physical AI and Humanoid Robotics
        </p>
      </header>

      {/* Search and Filter */}
      <div className="mb-6 sm:mb-8 space-y-3 sm:space-y-4 px-4 sm:px-6">
        {/* Search Bar */}
        <div className="relative max-w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 sm:h-5 sm:w-5 text-neon-blue" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search glossary terms..."
            className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 border border-light-gray rounded-lg sm:rounded-xl focus:ring-2 focus:ring-neon-blue focus:border-neon-blue bg-white text-carbon-black font-mono text-sm sm:text-base"
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors font-mono ${
                selectedCategory === category
                  ? "bg-neon-blue text-white"
                  : "nm-card text-dark-gray hover:text-neon-blue"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-sm text-gray-400 font-mono">
          {filteredTerms.length} term{filteredTerms.length !== 1 ? "s" : ""} found
        </p>
      </div>

      {/* Glossary Terms */}
      <div className="space-y-6">
        {filteredTerms.map((term) => (
          <div
            key={term.term}
            className="nm-card p-6 hover:shadow-lg transition-all duration-300 nm-hover-lift"
          >
            <div className="flex items-start justify-between mb-3">
              <h2 className="text-2xl font-bold text-carbon-black font-mono">
                {highlightedText(term.term, searchTerm)}
              </h2>
              <span className="nm-tech-label">
                {term.category}
              </span>
            </div>

            <p className="text-lg text-dark-gray mb-4 leading-relaxed">
              {highlightedText(term.definition, searchTerm)}
            </p>

            {term.relatedTerms && term.relatedTerms.length > 0 && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-carbon-black mb-2 font-mono">Related Terms:</h3>
                <div className="flex flex-wrap gap-2">
                  {term.relatedTerms.map((relatedTerm) => (
                    <button
                      key={relatedTerm}
                      onClick={() => setSearchTerm(relatedTerm)}
                      className="px-2 py-1 nm-card text-dark-gray hover:text-neon-blue text-sm hover:shadow-md transition-all duration-200 font-mono"
                    >
                      {relatedTerm}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {term.chapterReference && (
              <div className="flex items-center space-x-2">
                <Book className="w-4 h-4 text-neon-blue" />
                <a
                  href={`/chapters/part-1-foundations/${term.chapterReference}`}
                  className="text-sm text-neon-blue hover:text-electric-blue flex items-center space-x-1 font-mono"
                >
                  <span>Learn more in {term.chapterReference}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredTerms.length === 0 && (
        <div className="text-center py-12">
          <Book className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-lg text-dark-gray mb-2 font-mono">
            No terms found matching your criteria
          </p>
          <p className="text-sm text-gray-400 font-mono">
            Try adjusting your search or category filter
          </p>
        </div>
      )}
    </div>
  );
}