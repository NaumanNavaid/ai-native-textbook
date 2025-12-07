"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChapterHeader, SectionCard, Callout, DiagramContainer, InteractiveCode, ExpandableSection } from "./BookTheme";
import { Cpu, Zap, Info, AlertTriangle, Lightbulb, CircuitBoard } from "lucide-react";
import { RobotArmIcon, SensorIcon, ChipIcon, GearIcon, BlueprintIcon, RobotHeadIcon, ActuatorIcon } from "./RoboticsIcons";

interface MDXProviderProps {
  children: React.ReactNode;
}

// Custom components for MDX with futuristic theme
const components = {
  // Typography with Neo-Machina styling
  h1: ({ children, ...props }: any) => (
    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold mt-3 sm:mt-6 mb-2 sm:mb-4 text-carbon-black font-mono leading-tight px-0"
      {...props}
    >
      {children}
    </motion.h1>
  ),
  h2: ({ children, ...props }: any) => (
    <motion.h2
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="text-lg sm:text-xl md:text-3xl lg:text-4xl font-semibold mt-3 sm:mt-6 mb-2 sm:mb-3 text-carbon-black font-mono leading-tight px-0"
      {...props}
    >
      {children}
    </motion.h2>
  ),
  h3: ({ children, ...props }: any) => (
    <motion.h3
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="text-base sm:text-lg md:text-2xl lg:text-3xl font-semibold mt-2 sm:mt-5 mb-2 sm:mb-3 text-carbon-black font-mono leading-tight px-0"
      {...props}
    >
      {children}
    </motion.h3>
  ),
  h4: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4 className="text-sm sm:text-base md:text-xl lg:text-2xl font-semibold mt-2 sm:mt-4 mb-1 sm:mb-3 text-carbon-black font-mono leading-tight px-0" {...props}>
      {children}
    </h4>
  ),
  p: ({ children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="text-sm sm:text-base leading-relaxed mb-2 sm:mb-4 text-dark-gray px-0 break-words" {...props}>
      {children}
    </p>
  ),
  // Lists with Neo-Machina styling
  ul: ({ children, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="list-disc pl-3 sm:pl-6 mb-2 sm:mb-4 space-y-1" {...props}>
      {children}
    </ul>
  ),
  ol: ({ children, ...props }: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="list-decimal pl-3 sm:pl-6 mb-2 sm:mb-4 space-y-1" {...props}>
      {children}
    </ol>
  ),
  li: ({ children, ...props }: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="text-sm sm:text-base text-dark-gray pl-1 break-words" {...props}>
      {children}
    </li>
  ),
  // Blockquote with Neo-Machina styling
  blockquote: ({ children, className }: React.HTMLAttributes<HTMLQuoteElement>) => (
    <motion.blockquote
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className={`border-l-4 border-neon-blue pl-2 sm:pl-6 italic my-2 sm:my-6 text-sm sm:text-base text-dark-gray bg-off-white py-2 sm:py-4 rounded-r-lg ${className || ''}`}
    >
      {children}
    </motion.blockquote>
  ),
  // Code blocks with Neo-Machina styling
  pre: ({ children, ...props }: React.HTMLAttributes<HTMLPreElement>) => (
    <div className="my-2 sm:my-6 relative group w-full overflow-x-clip">
      <pre className="bg-carbon-black border-none p-2 sm:p-4 md:p-6 rounded-xl overflow-x-auto font-mono text-xs sm:text-sm text-white relative shadow-lg w-full" {...props}>
        <div className="absolute top-0 left-0 right-0 h-1 bg-neon-blue rounded-t-xl shadow-[0_0_20px_rgba(0,217,255,0.3)]"></div>
        {children}
      </pre>
    </div>
  ),
  code: ({ children, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <code className="bg-sky-blue border border-soft-blue px-1 py-0.5 rounded-lg text-neon-blue font-mono text-xs break-all" {...props}>
      {children}
    </code>
  ),
  // Links with Neo-Machina styling
  a: ({ children, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      href={href}
      className="text-neon-blue hover:text-electric-blue transition-colors duration-200"
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      {...props}
    >
      {children}
    </a>
  ),
  // Tables with Neo-Machina styling
  table: ({ children, ...props }: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="overflow-x-auto my-2 sm:my-6 w-full">
      <table className="min-w-full bg-white border border-light-gray rounded-xl overflow-hidden shadow-md text-xs" {...props}>
        {children}
      </table>
    </div>
  ),
  thead: ({ children, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead className="bg-off-white" {...props}>
      {children}
    </thead>
  ),
  tbody: ({ children, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <tbody className="divide-y divide-light-gray" {...props}>
      {children}
    </tbody>
  ),
  tr: ({ children, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => (
    <tr className="hover:bg-sky-blue transition-colors" {...props}>
      {children}
    </tr>
  ),
  th: ({ children, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th className="text-left p-1 sm:p-4 font-semibold text-carbon-black uppercase tracking-wider text-xs font-mono break-words" {...props}>
      {children}
    </th>
  ),
  td: ({ children, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td className="p-1 sm:p-4 text-dark-gray break-words" {...props}>
      {children}
    </td>
  ),
  // Custom components for book content
  ChapterHeader,
  SectionCard,
  Callout,
  Diagram: ({ src, alt, title, caption, techLabels, children }: {
  src?: string;
  alt?: string;
  title?: string;
  caption?: string;
  techLabels?: string[];
  children?: React.ReactNode;
}) => {
  // If there are children (like code blocks), render them directly
  if (children) {
    return (
      <DiagramContainer
        title={title || alt || "Diagram"}
        caption={caption}
        techLabels={techLabels || []}
      >
        <pre className="bg-black/60 border border-cyan-500/20 p-4 rounded-lg overflow-x-auto font-mono text-sm text-gray-300">
          {children}
        </pre>
      </DiagramContainer>
    );
  }

  // If src is provided, render as image
  if (src) {
    return (
      <DiagramContainer
        title={title || alt || "Diagram"}
        caption={caption}
        techLabels={techLabels || []}
      >
        <img src={src} alt={alt || title} className="w-full rounded-lg" />
      </DiagramContainer>
    );
  }

  // Fallback
  return (
    <DiagramContainer
      title={title || alt || "Diagram"}
      caption={caption}
      techLabels={techLabels || []}
    >
      {children}
    </DiagramContainer>
  );
},
  Equation: ({ children }: { children: React.ReactNode }) => (
    <div className="my-8 text-center">
      <div className="inline-block bg-black/60 border border-cyan-500/20 p-6 rounded-lg">
        <div className="text-2xl font-mono text-cyan-300">
          {children}
        </div>
      </div>
    </div>
  ),
  Exercise: ({ children, number }: { children: React.ReactNode; number: string }) => (
    <Callout type="tech" title={`Exercise ${number}`}>
      {children}
    </Callout>
  ),
  Note: ({ children }: { children: React.ReactNode }) => (
    <Callout type="info" title="Note">
      {children}
    </Callout>
  ),
  Warning: ({ children }: { children: React.ReactNode }) => (
    <Callout type="warning" title="Warning">
      {children}
    </Callout>
  ),
  Info: ({ children }: { children: React.ReactNode }) => (
    <Callout type="tip" title="Info">
      {children}
    </Callout>
  ),
  // Expandable sections
  Expandable: ({ title, children, defaultExpanded = false }: { title: string; children: React.ReactNode; defaultExpanded?: boolean }) => (
    <ExpandableSection title={title} defaultExpanded={defaultExpanded} icon={<GearIcon className="w-5 h-5 text-neon-blue" />}>
      {children}
    </ExpandableSection>
  ),
  // Interactive code blocks
  CodeBlock: ({ code, language, title }: { code: string; language?: string; title?: string }) => (
    <InteractiveCode code={code} language={language} title={title} />
  ),
  // Horizontal rule with Neo-Machina styling
  hr: ({ ...props }: React.HTMLAttributes<HTMLHRElement>) => (
    <hr className="my-8 border-0 h-px bg-light-gray" {...props} />
  ),
  // Robotics Icons
  RobotArm: ({ className = "w-6 h-6 inline-block" }: { className?: string }) => (
    <motion.div
      whileHover={{ rotate: 360, scale: 1.1 }}
      transition={{ duration: 0.5 }}
      className="inline-block"
    >
      <RobotArmIcon className={`${className} text-neon-blue`} />
    </motion.div>
  ),
  Sensor: ({ className = "w-6 h-6 inline-block" }: { className?: string }) => (
    <motion.div
      whileHover={{ scale: 1.2 }}
      transition={{ duration: 0.2 }}
      className="inline-block"
    >
      <SensorIcon className={`${className} text-neon-blue`} />
    </motion.div>
  ),
  Chip: ({ className = "w-6 h-6 inline-block" }: { className?: string }) => (
    <motion.div
      whileHover={{ rotate: 180 }}
      transition={{ duration: 0.5 }}
      className="inline-block"
    >
      <ChipIcon className={`${className} text-neon-blue`} />
    </motion.div>
  ),
  Gear: ({ className = "w-6 h-6 inline-block" }: { className?: string }) => (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      className="inline-block"
    >
      <GearIcon className={`${className} text-neon-blue`} />
    </motion.div>
  ),
  RobotHead: ({ className = "w-6 h-6 inline-block" }: { className?: string }) => (
    <motion.div
      whileHover={{ y: [-2, 0, -2] }}
      transition={{ duration: 0.5, repeat: Infinity }}
      className="inline-block"
    >
      <RobotHeadIcon className={`${className} text-neon-blue`} />
    </motion.div>
  ),
  Actuator: ({ className = "w-6 h-6 inline-block" }: { className?: string }) => (
    <motion.div
      whileHover={{ x: [0, -2, 0, 2, 0] }}
      transition={{ duration: 0.5 }}
      className="inline-block"
    >
      <ActuatorIcon className={`${className} text-neon-blue`} />
    </motion.div>
  ),
  Blueprint: ({ className = "w-6 h-6 inline-block" }: { className?: string }) => (
    <motion.div
      whileHover={{ scale: 1.1 }}
      transition={{ duration: 0.2 }}
      className="inline-block"
    >
      <BlueprintIcon className={`${className} text-neon-blue opacity-70`} />
    </motion.div>
  ),
};

export function MDXProvider({ children }: MDXProviderProps) {
  return (
    <div className="prose max-w-none min-h-screen w-screen lg:w-full">
      <div className="w-screen lg:w-full px-1 sm:px-2 md:px-4 lg:px-6 py-1 sm:py-4 md:py-8 lg:py-12 bg-white overflow-x-clip">
        {children}
      </div>
    </div>
  );
}

export { components };