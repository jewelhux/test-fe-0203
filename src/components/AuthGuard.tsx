import { Box, Button, Paper, Typography } from "@mui/material";
import Link from "next/link";
import { useAppSelector } from "../hooks";

const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const auth = useAppSelector((state) => state.auth);

  if (!auth.token || !auth.user) {
    return (
      <Paper sx={{ p: 4, textAlign: "center" }} className="fade-in">
        <Typography variant="h5" gutterBottom>
          Доступ только для авторизованных
        </Typography>
        <Typography sx={{ mb: 2 }}>
          Войдите, чтобы управлять задачами и получать отчеты.
        </Typography>
        <Box display="flex" justifyContent="center" gap={2}>
          <Button component={Link} href="/login" variant="contained">
            Вход
          </Button>
          <Button component={Link} href="/register" variant="outlined">
            Регистрация
          </Button>
        </Box>
      </Paper>
    );
  }

  return <>{children}</>;
};

export default AuthGuard;
