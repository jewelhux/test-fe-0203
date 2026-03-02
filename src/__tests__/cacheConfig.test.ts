import { api } from "../store/api";

describe("RTK Query cache configuration", () => {
  it("sets TTL to 5 minutes or less", () => {
    expect(api.keepUnusedDataFor).toBe(300);
  });

  it("invalidates cache on mutations", () => {
    const defs = (api as any).endpointDefinitions;
    expect(defs.getTasks.providesTags).toBeDefined();
    expect(defs.addTask.invalidatesTags).toBeDefined();
    expect(defs.updateTask.invalidatesTags).toBeDefined();
    expect(defs.deleteTask.invalidatesTags).toBeDefined();
  });
});
