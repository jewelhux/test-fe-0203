import { useState } from "react";
import { Alert, Box, Button, Paper, Stack, TextField, Typography } from "@mui/material";
import Layout from "../components/Layout";
import { useRegisterMutation } from "../store/api";

const RegisterPage = () => {
  const [register, { isLoading }] = useRegisterMutation();
  const [form, setForm] = useState({ username: "", firstName: "", lastName: "" });
  const [message, setMessage] = useState<string | null>(null);

  const handleChange = (field: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage(null);
    try {
      const response = await register(form).unwrap();
      setMessage(`Пользователь ${response.username} создан. Теперь войдите через страницу входа.`);
      setForm({ username: "", firstName: "", lastName: "" });
    } catch {
      setMessage("Не удалось зарегистрировать пользователя.");
    }
  };

  return (
    <Layout>
      <Paper sx={{ p: 4, maxWidth: 520, mx: "auto" }} className="fade-in">
        <Stack spacing={2}>
          <Typography variant="h5">Регистрация</Typography>
          {message && <Alert severity={message.startsWith("Пользователь") ? "success" : "error"}>{message}</Alert>}
          <Box component="form" onSubmit={handleSubmit} display="grid" gap={2}>
            <TextField label="Username" value={form.username} onChange={handleChange("username")} required />
            <TextField label="Имя" value={form.firstName} onChange={handleChange("firstName")} required />
            <TextField label="Фамилия" value={form.lastName} onChange={handleChange("lastName")} required />
            <Button type="submit" variant="contained" disabled={isLoading}>
              Зарегистрироваться
            </Button>
          </Box>
        </Stack>
      </Paper>
    </Layout>
  );
};

export default RegisterPage;
