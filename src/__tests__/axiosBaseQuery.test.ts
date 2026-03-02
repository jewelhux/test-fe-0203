import axios from "axios";
import { axiosBaseQuery } from "../lib/axiosBaseQuery";

jest.mock("axios");
const mockedAxios = axios as jest.MockedFunction<typeof axios>;

describe("axiosBaseQuery", () => {
  it("adds Authorization header when token exists", async () => {
    mockedAxios.mockResolvedValueOnce({ data: { ok: true } });
    const baseQuery = axiosBaseQuery({ baseUrl: "https://example.com" });

    const result = await baseQuery(
      { url: "/test" },
      { getState: () => ({ auth: { token: "token" } }) } as any,
      {}
    );

    expect(result).toEqual({ data: { ok: true } });
    expect(mockedAxios).toHaveBeenCalledWith(
      expect.objectContaining({
        headers: { Authorization: "Bearer token" }
      })
    );
  });
});
