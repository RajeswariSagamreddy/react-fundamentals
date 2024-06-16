import { Provider } from "react-redux";
import { render } from "@testing-library/react";
import { mockStore } from "../store";

export const renderWithProvider = (
  ui,
  {
    preloadedState = {},
    store = mockStore(preloadedState),
    ...renderOptions
  } = {}
) => {
  const Wrapper = ({ children }) => (
    <Provider store={store}>{children}</Provider>
  );

  return { store, ...render(ui, { wrapper: Wrapper, ...renderOptions }) };
};
