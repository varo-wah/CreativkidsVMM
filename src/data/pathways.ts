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
  {
    title: "Introduction to LEGO Robotics",
    track: "Building",
    prompt: "Build a chassis with two wheels. How does moving the battery change its balance?"
  },
  {
    title: "Sensors and Motors",
    track: "Robotics",
    prompt: "Make a motor turn when a hand approaches a sensor. What should happen as the hand moves away?"
  },
  {
    title: "Arduino Basics",
    track: "Electronics",
    prompt: "Program an LED to blink. Which line of code controls the pause between flashes?"
  },
  {
    title: "Line Following Robot",
    track: "Coding",
    prompt: "Guide a robot along a dark line. How should the wheels turn if it drifts too far to the right?"
  },
  {
    title: "Robotic Arm Control",
    track: "Automation",
    prompt: "Find the joint angles that let the arm pick up a block. Can it return to that spot three times?"
  },
  {
    title: "Computer Vision Introduction",
    track: "AI foundations",
    prompt: "Compare pictures of the same brick in sunlight and shade. Which features stay the same?"
  }
];
