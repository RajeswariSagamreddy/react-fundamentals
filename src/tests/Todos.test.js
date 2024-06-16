import { Todos } from "../components/Todos";
import { renderWithProvider } from "../utils/renderWithProvider";

describe("Todos", () => {
  it("should render todos if isLoaded -> true", () => {
    const todoTitle = "test todo";
    const { queryByText } = renderWithProvider(<Todos />, {
      preloadedState: {
        todos: { items: [{ title: todoTitle, id: 1 }], isLoaded: true },
      },
    });

    expect(queryByText(todoTitle)).toBeInTheDocument();
  });

  it("should NOT render todos if isLoaded -> false", () => {
    const todoTitle = "test todo";
    const { queryByText, container } = renderWithProvider(<Todos />, {
      preloadedState: {
        todos: { items: [{ title: todoTitle, id: 1 }], isLoaded: false },
      },
    });

    expect(queryByText(todoTitle)).not.toBeInTheDocument();
    expect(container.querySelector(".loader")).toBeInTheDocument();
  });
});
