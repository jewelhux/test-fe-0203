import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskForm from "../components/TaskForm";

describe("TaskForm", () => {
  it("submits trimmed title", async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();
    render(<TaskForm onSubmit={onSubmit} isLoading={false} />);

    await user.type(screen.getByLabelText("Новая задача"), "  test  ");
    await user.click(screen.getByRole("button", { name: "Добавить" }));

    expect(onSubmit).toHaveBeenCalledWith("test");
  });
});
