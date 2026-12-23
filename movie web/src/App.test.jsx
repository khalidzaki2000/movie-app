import { ApolloClient, ApolloLink, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import App from "./App";

afterEach(() => {
  cleanup();
  localStorage.clear();
  window.history.replaceState(null, "", "/");
});

function renderApp() {
  const client = new ApolloClient({
    link: ApolloLink.empty(),
    cache: new InMemoryCache(),
  });

  return render(
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>,
  );
}

test("renders the movie app sign-in screen", () => {
  renderApp();
  expect(screen.getByText(/welcome to movies/i)).toBeInTheDocument();
});

test("keeps authenticated movie routes open after a page refresh", () => {
  localStorage.setItem("token", "test-token");
  localStorage.setItem("currentUser", "test-user");
  window.history.replaceState(null, "", "/movies");

  renderApp();
  expect(screen.getByText("Library")).toBeInTheDocument();
});
