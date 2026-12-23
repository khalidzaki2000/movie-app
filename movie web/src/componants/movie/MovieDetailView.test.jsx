import { MockedProvider } from "@apollo/client/testing/react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, expect, test } from "vitest";
import MovieContext from "../../context/MovieContext";
import { GET_MOVIE, UPDATE_MOVIE } from "../../backend/queries";
import MovieDetailView from "./MovieDetailView";

afterEach(cleanup);

const movie = {
  id: "6b2b2fc0f47db3e41c50598e",
  movieName: "Example Movie",
  user: "6b2b2f8cf47db3e41c50598d",
  releaseDate: "2026-12-23",
  duration: 2,
  actors: ["Example Actor"],
  averageRating: 0,
  feedBack: [],
};

function renderMovieDetail(mocks) {
  render(
    <MockedProvider mocks={mocks}>
      <MovieContext.Provider value={{ currentUser: movie.user }}>
        <MemoryRouter initialEntries={[`/movie/${movie.id}`]}>
          <Routes>
            <Route path="/movie/:id" element={<MovieDetailView />} />
          </Routes>
        </MemoryRouter>
      </MovieContext.Provider>
    </MockedProvider>,
  );
}

function getMovieMock(result) {
  return {
    request: {
      query: GET_MOVIE,
      variables: { id: movie.id },
    },
    result: { data: { getMovie: result } },
  };
}

test("populates the detail fields from the getMovie response", async () => {
  renderMovieDetail([getMovieMock(movie)]);

  expect(await screen.findByDisplayValue(movie.movieName)).toBeDisabled();
  expect(screen.getByDisplayValue(String(movie.duration))).toBeDisabled();
  expect(screen.getByDisplayValue(movie.releaseDate)).toBeDisabled();
  expect(screen.getByDisplayValue(movie.actors.join(", "))).toBeDisabled();
});

test("adds feedback without leaving the movie details page", async () => {
  const user = userEvent.setup();
  const feedback = {
    user: movie.user,
    rating: 7,
    userFeedBack: "Great movie",
  };
  const updatedMovie = { ...movie, feedBack: [feedback] };

  renderMovieDetail([
    getMovieMock(movie),
    {
      request: {
        query: UPDATE_MOVIE,
        variables: {
          id: movie.id,
          feedBack: [feedback],
        },
      },
      result: {
        data: {
          Update: { id: movie.id, movieName: movie.movieName },
        },
      },
    },
    getMovieMock(updatedMovie),
  ]);

  await user.click(screen.getByRole("button", { name: "Give Feedback" }));
  await user.type(
    screen.getByPlaceholderText("Rating out of ten...."),
    String(feedback.rating),
  );
  await user.type(
    screen.getByPlaceholderText("write your FeedBack..."),
    feedback.userFeedBack,
  );
  await user.click(screen.getByRole("button", { name: "Add Feedback" }));

  expect(
    await screen.findByText(`comment: ${feedback.userFeedBack}`),
  ).toBeInTheDocument();
  expect(screen.getByDisplayValue(movie.movieName)).toBeInTheDocument();
});
