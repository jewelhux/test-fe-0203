import { buildReport } from "../lib/report";
import type { Task } from "../types";

export type ReportWorkerMessage =
  | { type: "build"; payload: Task[] }
  | { type: "result"; payload: ReturnType<typeof buildReport> };

self.onmessage = (event: MessageEvent<ReportWorkerMessage>) => {
  if (event.data.type === "build") {
    const result = buildReport(event.data.payload);
    self.postMessage({ type: "result", payload: result } as ReportWorkerMessage);
  }
};
