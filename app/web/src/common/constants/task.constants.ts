export const PRIORITIES = {
  high:   { label: "High",   color: "#ff6584", bg: "rgba(255,101,132,0.15)" },
  medium: { label: "Medium", color: "#f7971e", bg: "rgba(247,151,30,0.15)" },
  low:    { label: "Low",    color: "#43e97b", bg: "rgba(67,233,123,0.15)" },
};

export const COLS = ["To Do", "In Progress", "Review", "Done"];

export const INITIAL_TASKS = [
  { id: 1, title: "Design system tokens", desc: "Set up color, spacing, and typography variables", project: "Design", priority: "high",   col: "In Progress", tags: ["UI", "Tokens"],   due: "2026-04-01", done: false },
  { id: 2, title: "API integration",       desc: "Connect backend endpoints to the React app",     project: "Dev",    priority: "medium", col: "To Do",        tags: ["Backend"],       due: "2026-04-05", done: false },
  { id: 3, title: "Write unit tests",      desc: "Cover all utility functions with Jest",           project: "Dev",    priority: "low",    col: "To Do",        tags: ["Testing"],       due: "2026-04-10", done: false },
  { id: 4, title: "User research",         desc: "Interview 5 users about onboarding flow",         project: "UX",     priority: "high",   col: "Review",       tags: ["Research"],      due: "2026-03-29", done: false },
  { id: 5, title: "Landing page copy",     desc: "Write hero section and feature descriptions",     project: "Marketing", priority: "medium", col: "Done",      tags: ["Copy"],          due: "2026-03-28", done: true  },
];

export const PROJECTS = ["All", "Dev", "Design", "UX", "Marketing"];