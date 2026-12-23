import mongoose from "mongoose";
import * as setup from "../../__tests__/setup";
import { MovieModel } from "../../models";
import { getAllSortedMovies } from "../movie";

let testMongo: setup.TestMongoConn;

beforeEach(async () => {
  testMongo = await setup.beforeEach();
});

afterEach(() => setup.afterEach(testMongo));

it("returns movies when sorting is unset or empty, and sorts when requested", async () => {
  await MovieModel.create([
    {
      movieName: "Zebra",
      releaseDate: "2020-01-01",
      duration: 100,
      actors: [],
      averageRating: 0,
      user: new mongoose.Types.ObjectId(),
    },
    {
      movieName: "Alpha",
      releaseDate: "2020-01-01",
      duration: 100,
      actors: [],
      averageRating: 0,
      user: new mongoose.Types.ObjectId(),
    },
  ]);

  const withoutOption = await getAllSortedMovies(undefined, {});
  const withEmptyOption = await getAllSortedMovies(undefined, { type: "" });
  const sorted = await getAllSortedMovies(undefined, { type: "movieName" });

  expect(withoutOption).toHaveLength(2);
  expect(withEmptyOption).toHaveLength(2);
  expect(sorted.map((movie) => movie.movieName)).toEqual(["Alpha", "Zebra"]);
});
