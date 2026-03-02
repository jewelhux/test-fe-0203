import { useState } from "react";
import { Alert, Box, Button, Paper, Stack, TextField, Typography } from "@mui/material";
import { useRouter } from "next/router";
import Layout from "../components/Layout";
import { useLoginMutation } from "../store/api";
import { useAppDispatch } from "../hooks";
import { setCredentials, setAuthError } from "../store/authSlice";

const LoginPage = () => {
  const [username, setUsername] = useState("kminchelle");
  const [password, setPassword] = useState("0lelplR");
  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    try {
      const response = await login({ username, password }).unwrap();
      dispatch(
        setCredentials({
          token: response.token,
          user: {
            id: response.id,
            username: response.username,
            firstName: response.firstName,
            lastName: response.lastName,
            token: response.token
          }
        })
      );
      router.push("/tasks");
    } catch {
      const message = "Неверные учетные данные.";
      dispatch(setAuthError(message));
      setError(message);
    }
  };

  return (
    <Layout>
      <Paper sx={{ p: 4, maxWidth: 480, mx: "auto" }} className="fade-in">
        <Stack spacing={2}>
          <Typography variant="h5">Вход</Typography>
          <Typography variant="body2" color="text.secondary">
            Используйте демо-аккаунт DummyJSON или ваши учетные данные.
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <Box component="form" onSubmit={handleSubmit} display="grid" gap={2}>
            <TextField label="Username" value={username} onChange={(event) => setUsername(event.target.value)} />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <Button type="submit" variant="contained" disabled={isLoading}>
              Войти
            </Button>
          </Box>
        </Stack>
      </Paper>
    </Layout>
  );
};

export default LoginPage;
