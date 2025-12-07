'use client';

import React from 'react';
import { MDXProvider, components } from '@/components/MDXProvider';
import { motion } from 'framer-motion';
import { ChapterHeader, SectionCard, Callout, DiagramContainer, InteractiveCode, ExpandableSection } from '@/components/BookTheme';
import { Cpu, Zap, Info, AlertTriangle, Lightbulb, CircuitBoard, Bot, Brain, Sparkles } from 'lucide-react';

export default function ThemeDemo() {
  const sampleCode = `import numpy as np
from sklearn.ensemble import RandomForestClassifier

# Initialize the AI model
model = RandomForestClassifier(n_estimators=100, random_state=42)

# Training data
X = np.array([[1, 2], [3, 4], [5, 6], [7, 8]])
y = np.array([0, 1, 0, 1])

# Train the model
model.fit(X, y)

# Make predictions
predictions = model.predict([[9, 10]])
print(f"Prediction: {predictions[0]}")`;

  return (
    <MDXProvider>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Chapter Header */}
        <ChapterHeader
          chapterNumber={1}
          title="Introduction to Physical AI"
          subtitle="Exploring the intersection of artificial intelligence and robotics"
        />

        {/* Main content sections */}
        <SectionCard
          title="What is Physical AI?"
          icon={<Cpu className="w-6 h-6" />}
        >
          <p>
            Physical AI represents the cutting-edge fusion of artificial intelligence with robotics,
            creating machines that can perceive, reason, and act in the physical world. Unlike purely
            digital AI systems, physical AI agents have bodies that allow them to interact with their
            environment in meaningful ways.
          </p>
          <p>
            This field encompasses everything from humanoid robots to autonomous vehicles, from
            industrial manipulators to soft robotics. The key challenge is bridging the gap between
            perception and action, enabling machines to understand and navigate the complexities of
            the physical world.
          </p>
        </SectionCard>

        {/* Callouts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
          <Callout type="info" title="Key Concept">
            Embodied cognition is the principle that intelligence emerges from the interaction
            between an agent's brain, body, and environment.
          </Callout>
          <Callout type="warning" title="Challenge">
            The reality gap - the difference between simulation and real-world physics - remains
            one of the biggest hurdles in physical AI.
          </Callout>
        </div>

        {/* Interactive Code Example */}
        <SectionCard
          title="Basic AI Robot Controller"
          icon={<Bot className="w-6 h-6" />}
        >
          <InteractiveCode
            code={sampleCode}
            language="python"
            title="Sample Python Code for Robot Control"
          />
          <p className="mt-4">
            This example demonstrates a basic pattern recognition algorithm that could be used
            for robot decision-making. In practice, physical AI systems use much more sophisticated
            deep learning models combined with reinforcement learning.
          </p>
        </SectionCard>

        {/* Expandable Sections */}
        <SectionCard
          title="Core Technologies"
          icon={<Brain className="w-6 h-6" />}
        >
          <ExpandableSection
            title="Computer Vision"
            defaultExpanded={false}
            icon={<Sparkles className="w-5 h-5" />}
          >
            <p>
              Computer vision enables robots to perceive and understand visual information from
              their environment. Using deep learning techniques like convolutional neural networks
              (CNNs), robots can identify objects, navigate spaces, and interpret human gestures.
            </p>
            <ul className="mt-3 space-y-2">
              <li>Object detection and recognition</li>
              <li>Depth estimation and 3D reconstruction</li>
              <li>Visual SLAM (Simultaneous Localization and Mapping)</li>
              <li>Human pose estimation</li>
            </ul>
          </ExpandableSection>

          <ExpandableSection
            title="Reinforcement Learning"
            defaultExpanded={false}
            icon={<Zap className="w-5 h-5" />}
          >
            <p>
              Reinforcement learning allows robots to learn optimal behaviors through trial and error.
              By receiving rewards for desired actions and penalties for mistakes, robots can
              autonomously acquire complex skills without explicit programming.
            </p>
            <blockquote className="my-4">
              "The goal of reinforcement learning is to learn a policy that maximizes expected
              cumulative reward over time."
            </blockquote>
          </ExpandableSection>

          <ExpandableSection
            title="Control Systems"
            defaultExpanded={false}
            icon={<CircuitBoard className="w-5 h-5" />}
          >
            <p>
              Modern control systems, including model predictive control (MPC) and adaptive control,
              provide the mathematical foundation for robot motion. These systems ensure smooth,
              stable, and precise movement despite uncertainties in the environment.
            </p>
          </ExpandableSection>
        </SectionCard>

        {/* Diagram Container */}
        <DiagramContainer
          title="Physical AI Architecture"
          caption="The typical architecture of a physical AI system showing the flow from perception to action"
          techLabels={["Perception", "Planning", "Control", "Actuation"]}
        >
          <div className="flex flex-col items-center space-y-4 p-8">
            {/* Perception Layer */}
            <div className="futuristic-card w-full max-w-md">
              <h4 className="text-lg font-semibold mb-2 text-cyan-400">Perception Layer</h4>
              <p className="text-sm text-gray-400">Sensors • Vision • LIDAR • Proprioception</p>
            </div>

            {/* Arrow */}
            <div className="text-cyan-400">↓</div>

            {/* Processing Layer */}
            <div className="futuristic-card w-full max-w-md">
              <h4 className="text-lg font-semibold mb-2 text-magenta-400">Processing Layer</h4>
              <p className="text-sm text-gray-400">Neural Networks • SLAM • State Estimation</p>
            </div>

            {/* Arrow */}
            <div className="text-cyan-400">↓</div>

            {/* Planning Layer */}
            <div className="futuristic-card w-full max-w-md">
              <h4 className="text-lg font-semibold mb-2 text-purple-400">Planning Layer</h4>
              <p className="text-sm text-gray-400">Path Planning • Task Planning • Decision Making</p>
            </div>

            {/* Arrow */}
            <div className="text-cyan-400">↓</div>

            {/* Control Layer */}
            <div className="futuristic-card w-full max-w-md">
              <h4 className="text-lg font-semibold mb-2 text-cyan-400">Control Layer</h4>
              <p className="text-sm text-gray-400">Motion Control • Feedback Loops • Actuation</p>
            </div>
          </div>
        </DiagramContainer>

        {/* Additional Components */}
        <SectionCard
          title="Future Directions"
          icon={<Lightbulb className="w-6 h-6" />}
        >
          <p>
            The field of physical AI is rapidly evolving, with several exciting developments on the horizon:
          </p>
          <ol className="mt-4 space-y-3">
            <li>
              <strong className="text-cyan-400">Neuromorphic Computing:</strong> Brain-inspired chips that
              process information more efficiently for robotics applications.
            </li>
            <li>
              <strong className="text-magenta-400">Soft Robotics:</strong> Flexible, compliant robots that
              can safely interact with humans and delicate objects.
            </li>
            <li>
              <strong className="text-purple-400">Swarm Intelligence:</strong> Coordinated behavior of
              multiple robots working together to achieve complex tasks.
            </li>
          </ol>

          <div className="mt-6 p-4 bg-gradient-to-r from-cyan-500/10 to-magenta-500/10 rounded-lg border border-cyan-500/20">
            <p className="text-center text-lg font-semibold">
              The future of AI is not just in the cloud—it's in the physical world around us.
            </p>
          </div>
        </SectionCard>
      </motion.div>
    </MDXProvider>
  );
}