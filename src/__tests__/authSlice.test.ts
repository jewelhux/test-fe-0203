import authReducer, { logout, setCredentials, setAuthError } from "../store/authSlice";

describe("authSlice", () => {
  it("stores credentials", () => {
    const state = authReducer(
      undefined,
      setCredentials({ token: "token", user: { id: 1, username: "demo" } })
    );
    expect(state.token).toBe("token");
    expect(state.user?.username).toBe("demo");
  });

  it("clears auth on logout", () => {
    const state = authReducer(
      { token: "token", user: { id: 1, username: "demo" }, error: "err" },
      logout()
    );
    expect(state.token).toBeNull();
    expect(state.user).toBeNull();
    expect(state.error).toBeNull();
  });

  it("stores auth error", () => {
    const state = authReducer(undefined, setAuthError("boom"));
    expect(state.error).toBe("boom");
  });
});
