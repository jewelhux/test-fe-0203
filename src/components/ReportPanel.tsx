import { useEffect, useMemo, useRef, useState } from "react";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import type { ReportResult, Task } from "../types";
import { runReportWorker } from "../lib/reportWorkerClient";
import { getSocket } from "../lib/socket";

const ReportCard = ({ report, title }: { report: ReportResult; title: string }) => (
  <Paper variant="outlined" sx={{ p: 2 }}>
    <Typography variant="subtitle1" fontWeight={600}>
      {title}
    </Typography>
    <Typography>Всего задач: {report.total}</Typography>
    <Typography>Выполнено: {report.completed}</Typography>
    <Typography>В работе: {report.pending}</Typography>
    <Typography>Символов в названиях: {report.titleCharacters}</Typography>
    <Typography>Heavy score: {report.heavyScore}</Typography>
  </Paper>
);

const ReportPanel = ({ tasks }: { tasks: Task[] }) => {
  const [localReport, setLocalReport] = useState<ReportResult | null>(null);
  const [remoteReport, setRemoteReport] = useState<ReportResult | null>(null);
  const [loadingLocal, setLoadingLocal] = useState(false);
  const [loadingRemote, setLoadingRemote] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const loadingRemoteRef = useRef(false);
  const tasksSnapshot = useMemo(() => tasks.map((task) => ({ ...task })), [tasks]);

  useEffect(
    () => () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
      const socket = getSocket();
      socket.off("report:ready");
    },
    []
  );

  const buildLocalReport = async () => {
    setLoadingLocal(true);
    try {
      const report = await runReportWorker(tasksSnapshot);
      setLocalReport(report);
    } finally {
      setLoadingLocal(false);
    }
  };

  const requestRemoteReport = async () => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    setLoadingRemote(true);
    loadingRemoteRef.current = true;
    setStatusMessage("Запрос на генерацию отчета отправлен.");
    setRemoteReport(null);
    try {
      const response = await fetch("/api/report", { method: "POST" });
      if (!response.ok) {
        throw new Error("Request failed");
      }
      const { requestId } = (await response.json()) as { requestId: string };
      const socket = getSocket();
      if (!socket.connected) {
        socket.connect();
      }

      socket.emit("report:request", { requestId, tasks: tasksSnapshot });
      socket.off("report:ready");
      socket.on("report:ready", (payload: { requestId: string; report: ReportResult }) => {
        if (payload.requestId !== requestId) return;
        setRemoteReport(payload.report);
        setStatusMessage("Отчет готов и доставлен через WebSocket.");
        setLoadingRemote(false);
        loadingRemoteRef.current = false;
        if (timeoutRef.current) {
          window.clearTimeout(timeoutRef.current);
        }
      });

      timeoutRef.current = window.setTimeout(async () => {
        if (!loadingRemoteRef.current) return;
        const fallbackReport = await runReportWorker(tasksSnapshot);
        setRemoteReport(fallbackReport);
        setStatusMessage("Отчет готов (fallback без сервера).");
        setLoadingRemote(false);
        loadingRemoteRef.current = false;
      }, 3500);
    } catch {
      setStatusMessage("Не удалось запросить отчет.");
      setLoadingRemote(false);
      loadingRemoteRef.current = false;
    }
  };

  return (
    <Paper sx={{ p: 3 }} className="fade-in">
      <Typography variant="h6" gutterBottom>
        Отчеты и CPU-intensive обработка
      </Typography>
      <Typography variant="body2" sx={{ mb: 2 }}>
        Генерируйте отчет локально через Web Worker или запрашивайте через API с доставкой результата по WebSocket.
      </Typography>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 2 }}>
        <Button variant="contained" onClick={buildLocalReport} disabled={loadingLocal}>
          Локальный отчет (Worker)
        </Button>
        <Button variant="outlined" onClick={requestRemoteReport} disabled={loadingRemote}>
          Отчет через API + WebSocket
        </Button>
      </Stack>
      {statusMessage && (
        <Typography variant="caption" color="text.secondary">
          {statusMessage}
        </Typography>
      )}
      <Box mt={2} display="grid" gap={2} gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}>
        {localReport && <ReportCard report={localReport} title="Локальный отчет" />}
        {remoteReport && <ReportCard report={remoteReport} title="Асинхронный отчет" />}
      </Box>
    </Paper>
  );
};

export default ReportPanel;
