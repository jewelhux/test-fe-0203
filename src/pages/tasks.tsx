import { Alert, Box, Divider, Paper, Stack, Typography } from "@mui/material";
import Layout from "../components/Layout";
import AuthGuard from "../components/AuthGuard";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import ReportPanel from "../components/ReportPanel";
import { useAppSelector } from "../hooks";
import { useAddTaskMutation, useDeleteTaskMutation, useGetTasksQuery, useUpdateTaskMutation } from "../store/api";
import type { Task } from "../types";

const TasksPage = () => {
  const userId = useAppSelector((state) => state.auth.user?.id);
  const {
    data: tasks = [],
    isLoading,
    isFetching,
    isError
  } = useGetTasksQuery(userId ?? 0, { skip: !userId });
  const [addTask, { isLoading: isAdding }] = useAddTaskMutation();
  const [updateTask] = useUpdateTaskMutation();
  const [deleteTask] = useDeleteTaskMutation();

  const handleAdd = async (title: string) => {
    if (!userId) return;
    await addTask({ title, userId });
  };

  const handleToggle = async (task: Task) => {
    await updateTask({ id: task.id, completed: !task.completed });
  };

  const handleDelete = async (taskId: number) => {
    await deleteTask(taskId);
  };

  return (
    <Layout>
      <AuthGuard>
        <Stack spacing={3}>
          <Paper sx={{ p: 3 }} className="fade-in">
            <Typography variant="h5" gutterBottom>
              Мои задачи
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Данные кешируются на 5 минут. При изменении задач кэш автоматически инвалидируется.
            </Typography>
            <TaskForm onSubmit={handleAdd} isLoading={isAdding} />
            <Divider sx={{ my: 3 }} />
            {isLoading && <Typography>Загрузка...</Typography>}
            {isFetching && !isLoading && <Typography variant="caption">Обновление списка...</Typography>}
            {isError && <Alert severity="error">Не удалось загрузить задачи.</Alert>}
            {!isLoading && !isError && (
              <Box mt={2}>
                <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
              </Box>
            )}
          </Paper>
          <ReportPanel tasks={tasks} />
        </Stack>
      </AuthGuard>
    </Layout>
  );
};

export default TasksPage;
