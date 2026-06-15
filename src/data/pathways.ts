import { Bot, CircuitBoard, Rocket, Sparkles } from "lucide-react";

export const pathways = [
  {
    level: "Beginner",
    title: "Discover Robotics",
    description: "Learn core building habits, simple machines and step-by-step robot behavior.",
    icon: Sparkles
  },
  {
    level: "Builder",
    title: "Build and Debug",
    description: "Use sensors, motors and code to solve structured robotics challenges.",
    icon: CircuitBoard
  },
  {
    level: "Innovator",
    title: "Design Projects",
    description: "Plan original builds, prototype ideas and improve solutions through testing.",
    icon: Rocket
  },
  {
    level: "Advanced Robotics",
    title: "Control Real Systems",
    description: "Work with Arduino, Hiwonder platforms, robotic arms and applied automation.",
    icon: Bot
  }
];

export const learningModules = [
  "Introduction to LEGO Robotics",
  "Sensors and Motors",
  "Arduino Basics",
  "Line Following Robot",
  "Robotic Arm Control",
  "Computer Vision Introduction"
];
