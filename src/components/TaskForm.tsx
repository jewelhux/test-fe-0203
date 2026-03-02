import { useState } from "react";
import { Box, Button, TextField } from "@mui/material";

const TaskForm = ({ onSubmit, isLoading }: { onSubmit: (title: string) => void; isLoading: boolean }) => {
  const [title, setTitle] = useState("");

  return (
    <Box
      component="form"
      onSubmit={(event) => {
        event.preventDefault();
        if (!title.trim()) return;
        onSubmit(title.trim());
        setTitle("");
      }}
      display="flex"
      gap={2}
      alignItems="center"
    >
      <TextField
        fullWidth
        label="Новая задача"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <Button type="submit" variant="contained" disabled={isLoading}>
        Добавить
      </Button>
    </Box>
  );
};

export default TaskForm;
