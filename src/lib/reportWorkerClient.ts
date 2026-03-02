import type { ReportResult, Task } from "../types";
import type { ReportWorkerMessage } from "../workers/reportWorker";

export const runReportWorker = (tasks: Task[]): Promise<ReportResult> =>
  new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      reject(new Error("Worker is only available in the browser."));
      return;
    }

    const worker = new Worker(new URL("../workers/reportWorker.ts", import.meta.url));

    worker.onmessage = (event: MessageEvent<ReportWorkerMessage>) => {
      if (event.data.type === "result") {
        resolve(event.data.payload);
        worker.terminate();
      }
    };

    worker.onerror = (err) => {
      worker.terminate();
      reject(err);
    };

    worker.postMessage({ type: "build", payload: tasks } as ReportWorkerMessage);
  });
