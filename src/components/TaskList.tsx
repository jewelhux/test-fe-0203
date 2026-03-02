import { Card, CardContent, IconButton, Stack, Switch, Typography } from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import type { Task } from "../types";

const TaskList = ({
  tasks,
  onToggle,
  onDelete
}: {
  tasks: Task[];
  onToggle: (task: Task) => void;
  onDelete: (taskId: number) => void;
}) => (
  <Stack spacing={2}>
    {tasks.map((task, index) => (
      <Card
        key={task.id}
        className="stagger-item"
        style={{ animationDelay: `${index * 80}ms` }}
        variant="outlined"
      >
        <CardContent sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Typography
            sx={{
              textDecoration: task.completed ? "line-through" : "none",
              flexGrow: 1,
              mr: 2
            }}
          >
            {task.title}
          </Typography>
          <Switch checked={task.completed} onChange={() => onToggle(task)} />
          <IconButton onClick={() => onDelete(task.id)} aria-label="Удалить задачу">
            <DeleteOutlineIcon />
          </IconButton>
        </CardContent>
      </Card>
    ))}
  </Stack>
);

export default TaskList;
