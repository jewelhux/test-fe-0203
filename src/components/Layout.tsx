import Link from "next/link";
import { AppBar, Box, Button, Container, Toolbar, Typography } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../hooks";
import { logout } from "../store/authSlice";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const auth = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  return (
    <Box minHeight="100vh" display="flex" flexDirection="column">
      <AppBar position="sticky" color="transparent" elevation={0} sx={{ backdropFilter: "blur(12px)" }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            TaskFlow
          </Typography>
          <Button component={Link} href="/" color="inherit">
            Главная
          </Button>
          <Button component={Link} href="/tasks" color="inherit">
            Задачи
          </Button>
          {!auth.token ? (
            <>
              <Button component={Link} href="/login" color="inherit">
                Вход
              </Button>
              <Button component={Link} href="/register" color="inherit">
                Регистрация
              </Button>
            </>
          ) : (
            <Button color="inherit" onClick={() => dispatch(logout())}>
              Выйти
            </Button>
          )}
        </Toolbar>
      </AppBar>
      <Container sx={{ flexGrow: 1, py: 4 }}>{children}</Container>
    </Box>
  );
};

export default Layout;
