export type EventItem = {
  title: string;
  status: "Planning" | "Open for inquiry" | "Coming soon";
  description: string;
  audience: string;
};

export const events: EventItem[] = [
  {
    title: "Robotics Discovery Workshop",
    status: "Open for inquiry",
    description:
      "A short-format introduction for students who want to experience robotics before joining a regular class.",
    audience: "New students and parents"
  },
  {
    title: "Engineering Project Week",
    status: "Planning",
    description:
      "A focused build sprint where students design, test and present a practical engineering project.",
    audience: "Builder and innovator levels"
  },
  {
    title: "Advanced Robotics Showcase",
    status: "Coming soon",
    description:
      "A student presentation format for robotic arms, automation builds and advanced platform experiments.",
    audience: "Advanced robotics students"
  }
];
