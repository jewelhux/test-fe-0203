import type { Task, ReportResult } from "../types";

export const buildReport = (tasks: Task[]): ReportResult => {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;
  const titleCharacters = tasks.reduce((sum, task) => sum + task.title.length, 0);

  let heavyScore = 0;
  for (let i = 0; i < 300000; i += 1) {
    heavyScore = (heavyScore + (i % 97)) % 1000003;
  }

  return {
    total,
    completed,
    pending,
    titleCharacters,
    heavyScore
  };
};
