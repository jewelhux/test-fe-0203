import type { AppProps } from "next/app";
import { Provider } from "react-redux";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { useEffect } from "react";
import { store } from "../store";
import { theme } from "../theme";
import { useAppDispatch, useAppSelector } from "../hooks";
import { setCredentials, logout } from "../store/authSlice";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import "../styles/globals.css";

const AuthHydrator = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);

  useEffect(() => {
    const token = localStorage.getItem("tm_token");
    const rawUser = localStorage.getItem("tm_user");
    if (token && rawUser) {
      try {
        const user = JSON.parse(rawUser);
        dispatch(setCredentials({ token, user }));
      } catch {
        dispatch(logout());
      }
    }
  }, [dispatch]);

  useEffect(() => {
    if (auth.token && auth.user) {
      localStorage.setItem("tm_token", auth.token);
      localStorage.setItem("tm_user", JSON.stringify(auth.user));
    } else {
      localStorage.removeItem("tm_token");
      localStorage.removeItem("tm_user");
    }
  }, [auth.token, auth.user]);

  return <>{children}</>;
};

const App = ({ Component, pageProps }: AppProps) => (
  <Provider store={store}>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthHydrator>
        <Component {...pageProps} />
      </AuthHydrator>
    </ThemeProvider>
  </Provider>
);

export default App;
