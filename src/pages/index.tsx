import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import Link from "next/link";
import Layout from "../components/Layout";

const HomePage = () => (
  <Layout>
    <Paper className="fade-in" sx={{ p: { xs: 3, md: 6 } }}>
      <Stack spacing={3}>
        <Typography variant="h4">TaskFlow: умный менеджер задач</Typography>
        <Typography>
          Управляйте задачами, получайте отчеты в реальном времени и ускоряйте работу с кешированием запросов.
        </Typography>
        <Box display="flex" flexWrap="wrap" gap={2}>
          <Button component={Link} href="/login" variant="contained">
            Начать работу
          </Button>
          <Button component={Link} href="/tasks" variant="outlined">
            Перейти к задачам
          </Button>
        </Box>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 2
          }}
        >
          {[
            "JWT-аутентификация и защищенные действия",
            "Кеширование GET-запросов с TTL",
            "Отчеты через Web Workers и WebSocket"
          ].map((text, index) => (
            <Paper
              key={text}
              className="stagger-item"
              style={{ animationDelay: `${index * 120}ms` }}
              sx={{ p: 2 }}
              variant="outlined"
            >
              <Typography>{text}</Typography>
            </Paper>
          ))}
        </Box>
      </Stack>
    </Paper>
  </Layout>
);

export default HomePage;
