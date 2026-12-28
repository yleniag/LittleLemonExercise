import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

const renderApp = (route = "/") =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );

test("renders the semantic layout and Little Lemon logo", () => {
  renderApp();

  expect(screen.getByRole("banner")).toBeInTheDocument();
  expect(
    screen.getByRole("navigation", { name: /main navigation/i }),
  ).toBeInTheDocument();
  expect(screen.getByRole("main")).toBeInTheDocument();
  expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  expect(
    within(screen.getByRole("banner")).getByRole("img", {
      name: "Little Lemon",
    }),
  ).toBeInTheDocument();
});

test("navigation hash links point to existing sections", () => {
  renderApp();
  const nav = screen.getByRole("navigation", {
    name: /main navigation/i,
  });

  for (const link of within(nav).getAllByRole("link")) {
    const hash = new URL(link.href).hash;
    if (hash) {
      expect(document.querySelector(hash)).toBeInTheDocument();
    }
  }
});

test("renders the booking page on /booking", () => {
  renderApp("/booking");
  expect(
    screen.getByRole("heading", { name: /reserve a table/i }),
  ).toBeInTheDocument();
});
