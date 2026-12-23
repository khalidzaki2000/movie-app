import { MockedProvider } from "@apollo/client/testing/react";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, test } from "vitest";
import { GET_MOVIES } from "../../backend/queries";
import MoviesDeck from "./MoviesDeck";

afterEach(() => {
  cleanup();
  document.cookie = "sortType=; Max-Age=0; path=/";
});

const alpha = {
  id: "alpha",
  movieName: "Alpha",
  user: "user-1",
  releaseDate: "2020-01-01",
  duration: 3,
  actors: [],
  averageRating: 0,
  feedBack: [],
};
const zebra = {
  ...alpha,
  id: "zebra",
  movieName: "Zebra",
  duration: 1,
};

function moviesMock(type, movies, delay = 0) {
  return {
    request: {
      query: GET_MOVIES,
      variables: { type },
    },
    result: { data: { getAllSortedMovies: movies } },
    delay,
  };
}

function renderMoviesDeck(mocks) {
  render(
    <MockedProvider mocks={mocks}>
      <MemoryRouter>
        <MoviesDeck />
      </MemoryRouter>
    </MockedProvider>,
  );
}

function renderedMovieNames() {
  return screen
    .getAllByRole("heading", { level: 2 })
    .map((heading) => heading.textContent);
}

test("defaults to sorting by movie name", async () => {
  renderMoviesDeck([moviesMock("movieName", [alpha, zebra])]);

  expect(await screen.findByText("Alpha")).toBeInTheDocument();
  expect(screen.getByRole("combobox")).toHaveValue("movieName");
  expect(renderedMovieNames()).toEqual(["Alpha", "Zebra"]);
});

test("keeps the current cards visible and shows a spinner while sorting", async () => {
  document.cookie = "sortType=duration; path=/";
  const user = userEvent.setup();

  renderMoviesDeck([
    moviesMock("duration", [zebra, alpha]),
    moviesMock("movieName", [alpha, zebra], 500),
  ]);

  expect(await screen.findByText("Zebra")).toBeInTheDocument();
  const sortSelect = screen.getByRole("combobox");
  expect(sortSelect).toHaveValue("duration");

  await user.selectOptions(sortSelect, "movieName");

  expect(await screen.findByRole("status")).toHaveAccessibleName(
    "Loading movies",
  );
  expect(renderedMovieNames()).toEqual(["Zebra", "Alpha"]);
  expect(document.cookie).toContain("sortType=movieName");

  await waitFor(() => {
    expect(renderedMovieNames()).toEqual(["Alpha", "Zebra"]);
  });
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
});
