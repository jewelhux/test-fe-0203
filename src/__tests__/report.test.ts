import { buildReport } from "../lib/report";

describe("buildReport", () => {
  it("computes summary values", () => {
    const report = buildReport([
      { id: 1, title: "Alpha", completed: true, userId: 1 },
      { id: 2, title: "Beta", completed: false, userId: 1 }
    ]);

    expect(report.total).toBe(2);
    expect(report.completed).toBe(1);
    expect(report.pending).toBe(1);
    expect(report.titleCharacters).toBe(9);
    expect(report.heavyScore).toBeGreaterThan(0);
  });
});
