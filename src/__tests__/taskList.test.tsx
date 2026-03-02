import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskList from "../components/TaskList";
import type { Task } from "../types";

describe("TaskList", () => {
  const tasks: Task[] = [
    { id: 1, title: "First", completed: false, userId: 1 },
    { id: 2, title: "Second", completed: true, userId: 1 }
  ];

  it("toggles and deletes task", async () => {
    const user = userEvent.setup();
    const onToggle = jest.fn();
    const onDelete = jest.fn();

    render(<TaskList tasks={tasks} onToggle={onToggle} onDelete={onDelete} />);

    const switches = screen.getAllByRole("checkbox");
    await user.click(switches[0]);
    expect(onToggle).toHaveBeenCalledWith(tasks[0]);

    await user.click(screen.getAllByLabelText("Удалить задачу")[0]);
    expect(onDelete).toHaveBeenCalledWith(1);
  });
});
