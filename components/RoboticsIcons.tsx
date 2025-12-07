export const RobotArmIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Base */}
    <rect x="10" y="20" width="4" height="2" />
    {/* Lower arm */}
    <rect x="11" y="16" width="2" height="4" />
    {/* Joint */}
    <circle cx="12" cy="16" r="1.5" />
    {/* Middle arm */}
    <rect x="9" y="11" width="6" height="2" rx="1" />
    {/* Joint */}
    <circle cx="12" cy="11" r="1.5" />
    {/* Upper arm */}
    <rect x="11" y="7" width="2" height="4" />
    {/* Joint */}
    <circle cx="12" cy="7" r="1.5" />
    {/* Gripper base */}
    <rect x="10" y="4" width="4" height="3" rx="1" />
    {/* Gripper fingers */}
    <path d="M9 4 L7 2 M9 4 L7 6" />
    <path d="M15 4 L17 2 M15 4 L17 6" />
  </svg>
);

export const SensorIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Sensor body */}
    <circle cx="12" cy="12" r="3" />
    {/* Sensor waves */}
    <path d="M12 1 L12 5" />
    <path d="M12 19 L12 23" />
    <path d="M4.22 4.22 L7.05 7.05" />
    <path d="M16.95 16.95 L19.78 19.78" />
    <path d="M1 12 L5 12" />
    <path d="M19 12 L23 12" />
    <path d="M4.22 19.78 L7.05 16.95" />
    <path d="M16.95 7.05 L19.78 4.22" />
    {/* Center dot */}
    <circle cx="12" cy="12" r="1" fill="currentColor" />
  </svg>
);

export const ChipIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Chip body */}
    <rect x="4" y="4" width="16" height="16" rx="2" />
    {/* Internal circuit */}
    <rect x="8" y="8" width="8" height="8" rx="1" />
    {/* Connection points - top */}
    <line x1="12" y1="4" x2="12" y2="8" />
    {/* Connection points - bottom */}
    <line x1="12" y1="16" x2="12" y2="20" />
    {/* Connection points - left */}
    <line x1="4" y1="12" x2="8" y2="12" />
    {/* Connection points - right */}
    <line x1="16" y1="12" x2="20" y2="12" />
    {/* Corner pins */}
    <line x1="7" y1="4" x2="7" y2="2" />
    <line x1="17" y1="4" x2="17" y2="2" />
    <line x1="7" y1="20" x2="7" y2="22" />
    <line x1="17" y1="20" x2="17" y2="22" />
    <line x1="4" y1="7" x2="2" y2="7" />
    <line x1="4" y1="17" x2="2" y2="17" />
    <line x1="20" y1="7" x2="22" y2="7" />
    <line x1="20" y1="17" x2="22" y2="17" />
  </svg>
);

export const GearIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Outer gear */}
    <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" />
    {/* Inner circle */}
    <circle cx="12" cy="12" r="4" />
    {/* Gear teeth */}
    <path d="M12 2a2 2 0 0 1 0 4m0-4a2 2 0 0 0 0 4m-4 6a2 2 0 0 1 4 0m-4 0a2 2 0 0 0 4 0m6 0a2 2 0 0 1 4 0m-4 0a2 2 0 0 0 4 0m-6 6a2 2 0 0 1 0-4m0 4a2 2 0 0 0 0-4" />
  </svg>
);

export const BlueprintIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Paper background */}
    <rect x="3" y="3" width="18" height="18" rx="2" />
    {/* Grid lines */}
    <line x1="3" y1="9" x2="21" y2="9" strokeDasharray="2 2" />
    <line x1="3" y1="15" x2="21" y2="15" strokeDasharray="2 2" />
    <line x1="9" y1="3" x2="9" y2="21" strokeDasharray="2 2" />
    <line x1="15" y1="3" x2="15" y2="21" strokeDasharray="2 2" />
    {/* Center object */}
    <rect x="10" y="10" width="4" height="4" rx="0.5" />
    {/* Dimension lines */}
    <line x1="10" y1="18" x2="14" y2="18" />
    <line x1="10" y1="17" x2="10" y2="19" />
    <line x1="14" y1="17" x2="14" y2="19" />
    <line x1="18" y1="10" x2="18" y2="14" />
    <line x1="17" y1="10" x2="19" y2="10" />
    <line x1="17" y1="14" x2="19" y2="14" />
  </svg>
);

export const RobotHeadIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Head */}
    <rect x="6" y="4" width="12" height="10" rx="3" />
    {/* Eyes */}
    <circle cx="10" cy="8" r="1.5" />
    <circle cx="14" cy="8" r="1.5" />
    {/* Antenna */}
    <line x1="12" y1="4" x2="12" y2="1" />
    <circle cx="12" cy="1" r="1" />
    {/* Mouth */}
    <rect x="9" y="11" width="6" height="2" rx="1" />
    {/* Neck */}
    <rect x="10" y="14" width="4" height="3" />
  </svg>
);

export const ActuatorIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Cylinder body */}
    <rect x="4" y="8" width="16" height="8" rx="4" />
    {/* Piston rod */}
    <rect x="10" y="6" width="4" height="12" rx="2" />
    {/* Movement arrows */}
    <path d="M12 2 L12 6" markerEnd="url(#arrowhead)" />
    <path d="M12 18 L12 22" markerEnd="url(#arrowhead)" />
    {/* Arrow marker definition */}
    <defs>
      <marker
        id="arrowhead"
        markerWidth="10"
        markerHeight="7"
        refX="9"
        refY="3.5"
        orient="auto"
      >
        <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" />
      </marker>
    </defs>
  </svg>
);