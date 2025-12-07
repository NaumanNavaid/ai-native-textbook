import ChaptersPageClient from "./ChaptersPageClient";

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

// Hardcoded chapter data based on the actual content files
const hardcodedParts: Part[] = [
  {
    name: "Foundations of Physical AI",
    chapters: [
      {
        slug: "part-1-foundations/chapter-1-what-is-physical-ai",
        title: "What is Physical AI?",
        description: "Definition and scope of Physical AI, difference from digital AI, key characteristics, and historical context.",
        number: 1,
        part: "Foundations",
        math: false,
        diagrams: true,
        code: false
      },
      {
        slug: "part-1-foundations/chapter-2-embodied-intelligence",
        title: "Embodied Intelligence",
        description: "Understanding embodied AI, physical interaction with the environment, and sensorimotor integration.",
        number: 2,
        part: "Foundations",
        math: true,
        diagrams: true,
        code: true
      },
      {
        slug: "part-1-foundations/chapter-3-sensors-actuators-physical-limits",
        title: "Sensors, Actuators & Physical Limits",
        description: "Exploring the hardware constraints and capabilities of physical AI systems.",
        number: 3,
        part: "Foundations",
        math: true,
        diagrams: true,
        code: true
      }
    ]
  },
  {
    name: "Robotics Operating Systems",
    chapters: [
      {
        slug: "part-2-ros/chapter-4-ros2-fundamentals",
        title: "ROS 2 Fundamentals",
        description: "Introduction to ROS 2, its architecture, and core concepts for robotics development.",
        number: 4,
        part: "ROS",
        math: false,
        diagrams: true,
        code: true
      },
      {
        slug: "part-2-ros/chapter-5-nodes-topics-services-actions",
        title: "Nodes, Topics, Services & Actions",
        description: "Deep dive into ROS 2 communication patterns and component interactions.",
        number: 5,
        part: "ROS",
        math: false,
        diagrams: true,
        code: true
      },
      {
        slug: "part-2-ros/chapter-6-urdf-robot-description-tf-trees",
        title: "URDF, Robot Description & TF Trees",
        description: "Modeling robots in 3D space and managing coordinate transformations.",
        number: 6,
        part: "ROS",
        math: true,
        diagrams: true,
        code: true
      }
    ]
  },
  {
    name: "Simulation & Digital Twins",
    chapters: [
      {
        slug: "part-3-simulation/chapter-7-gazebo-physics-simulation",
        title: "Gazebo Physics Simulation",
        description: "Creating realistic physics-based simulations for robot testing and development.",
        number: 7,
        part: "Simulation",
        math: true,
        diagrams: true,
        code: true
      },
      {
        slug: "part-3-simulation/chapter-8-simulation-environments-worlds",
        title: "Simulation Environments & Worlds",
        description: "Designing complex scenarios and environments for robot testing.",
        number: 8,
        part: "Simulation",
        math: false,
        diagrams: true,
        code: true
      },
      {
        slug: "part-3-simulation/chapter-9-robot-models-plugins",
        title: "Robot Models & Plugins",
        description: "Creating realistic robot models with sensors, actuators, and custom behaviors.",
        number: 9,
        part: "Simulation",
        math: true,
        diagrams: true,
        code: true
      },
      {
        slug: "part-3-simulation/chapter-10-physics-simulations",
        title: "Advanced Physics Simulations",
        description: "Complex physics interactions, materials, and realistic dynamics in simulation.",
        number: 10,
        part: "Simulation",
        math: true,
        diagrams: true,
        code: true
      },
      {
        slug: "part-3-simulation/chapter-11-isaac-sim-platform",
        title: "Isaac Sim Platform",
        description: "NVIDIA's Isaac Sim for advanced robotics simulation and AI development.",
        number: 11,
        part: "Simulation",
        math: true,
        diagrams: true,
        code: true
      },
      {
        slug: "part-3-simulation/chapter-12-digital-twin-development",
        title: "Digital Twin Development",
        description: "Creating digital twins of physical systems for monitoring and control.",
        number: 12,
        part: "Simulation",
        math: true,
        diagrams: true,
        code: true
      }
    ]
  },
  {
    name: "Perception & Navigation",
    chapters: [
      {
        slug: "part-4-perception/chapter-13-computer-vision-fundamentals",
        title: "Computer Vision Fundamentals",
        description: "Image processing, feature detection, and visual perception for robots.",
        number: 13,
        part: "Perception",
        math: true,
        diagrams: true,
        code: true
      },
      {
        slug: "part-4-perception/chapter-14-sensor-fusion-algorithms",
        title: "Sensor Fusion Algorithms",
        description: "Combining data from multiple sensors for robust perception.",
        number: 14,
        part: "Perception",
        math: true,
        diagrams: true,
        code: true
      },
      {
        slug: "part-4-perception/chapter-15-localization-mapping-slam",
        title: "Localization, Mapping & SLAM",
        description: "Simultaneous Localization and Mapping for autonomous navigation.",
        number: 15,
        part: "Perception",
        math: true,
        diagrams: true,
        code: true
      },
      {
        slug: "part-4-perception/chapter-16-path-planning-navigation",
        title: "Path Planning & Navigation",
        description: "Algorithms for robot path planning and autonomous navigation.",
        number: 16,
        part: "Perception",
        math: true,
        diagrams: true,
        code: true
      }
    ]
  },
  {
    name: "Embodied Intelligence & VLA",
    chapters: [
      {
        slug: "part-5-embodied-ai/chapter-17-vision-language-action-models",
        title: "Vision-Language-Action Models",
        description: "Multimodal AI models that can see, understand language, and act.",
        number: 17,
        part: "Embodied AI",
        math: true,
        diagrams: true,
        code: true
      },
      {
        slug: "part-5-embodied-ai/chapter-18-learning-from-demonstration",
        title: "Learning from Demonstration",
        description: "Teaching robots through human demonstrations and imitation learning.",
        number: 18,
        part: "Embodied AI",
        math: true,
        diagrams: true,
        code: true
      },
      {
        slug: "part-5-embodied-ai/chapter-19-reinforcement-learning-robotics",
        title: "Reinforcement Learning in Robotics",
        description: "Applying RL algorithms to train robots through trial and error.",
        number: 19,
        part: "Embodied AI",
        math: true,
        diagrams: true,
        code: true
      },
      {
        slug: "part-5-embodied-ai/chapter-20-autonomous-humanoid-robots",
        title: "Autonomous Humanoid Robots",
        description: "Design principles and control strategies for humanoid robots.",
        number: 20,
        part: "Embodied AI",
        math: true,
        diagrams: true,
        code: true
      }
    ]
  }
];

export default function ChaptersPage() {
  return <ChaptersPageClient parts={hardcodedParts} />;
}