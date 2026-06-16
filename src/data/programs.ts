import {
  Bot,
  BrainCircuit,
  Cpu,
  Gauge,
  LucideIcon,
  Puzzle,
  RadioTower,
  Waypoints,
  Wrench
} from "lucide-react";

export type Program = {
  title: string;
  slug: string;
  summary: string;
  description: string;
  audience: string;
  outcomes: string[];
  icon: LucideIcon;
  accent: "red" | "yellow" | "green" | "slate";
};

export const programs: Program[] = [
  {
    title: "LEGO Robotics",
    slug: "lego-robotics",
    summary: "Structured robotics foundations using LEGO mechanisms, sensors and visual programming.",
    description:
      "Students learn mechanical design, sensor logic and robot behavior through guided builds and iterative challenges.",
    audience: "New and developing builders",
    outcomes: ["Build stable mechanisms", "Use sensors and motors", "Debug robot behavior"],
    icon: Puzzle,
    accent: "yellow"
  },
  {
    title: "Arduino & Electronics",
    slug: "arduino",
    summary: "Hands-on electronics, microcontrollers and real-world engineering projects.",
    description:
      "Students move from block-based robotics into circuits, components, code and working prototypes.",
    audience: "Students ready for electronics",
    outcomes: ["Read simple circuits", "Program inputs and outputs", "Prototype practical devices"],
    icon: Cpu,
    accent: "green"
  },
  {
    title: "Hiwonder Robotics",
    slug: "hiwonder-advanced-robotics",
    summary: "Advanced robotics with servo control, robotic arms, motion systems and applied coding.",
    description:
      "Students explore more capable robotics platforms while learning control logic, calibration and project planning.",
    audience: "Intermediate to advanced students",
    outcomes: ["Control robotic motion", "Plan complex builds", "Connect code to physical systems"],
    icon: Bot,
    accent: "red"
  },
  {
    title: "Coding & AI Foundations",
    slug: "student-learning",
    summary: "Programming concepts, problem solving and early AI literacy for robotics projects.",
    description:
      "Students build the reasoning skills needed to write code, understand automation and approach AI responsibly.",
    audience: "Curious learners across levels",
    outcomes: ["Understand algorithms", "Write project code", "Explore AI concepts safely"],
    icon: BrainCircuit,
    accent: "slate"
  }
];

export const advancedProgramHighlights = [
  {
    title: "Robotic Arm Control",
    text: "Students learn calibration, servo positions and repeatable movement patterns.",
    icon: Waypoints
  },
  {
    title: "Autonomous Navigation",
    text: "Projects introduce sensors, feedback loops and decision logic for mobile robots.",
    icon: Gauge
  },
  {
    title: "Connected Systems",
    text: "Learners connect hardware, software and communication modules into complete prototypes.",
    icon: RadioTower
  },
  {
    title: "Engineering Discipline",
    text: "Students document assumptions, test failures and refine their build decisions.",
    icon: Wrench
  }
];
