import { DeleteResponse, Response } from "../types";
import { Movie, MovieModel } from "../models";

export async function ADD(_: void, args: any): Promise<Movie> {
  const { movieName, releaseDate, duration, actors, user } = args;

  const movie = new MovieModel({
    movieName,
    releaseDate,
    duration,
    actors,
    averageRating: 0,
    user,
  });
  await movie.save();
  return movie;
}

export async function Update(_: void, args: any): Promise<Response> {
  const { id, feedBack } = args;
  const existingMovie = await MovieModel.findById(id);
  if (!existingMovie) throw new Error("This movie does not exist");

  const newFeedback = feedBack[0];
  const ratings = [
    ...existingMovie.feedBack.map((item) => item.rating),
    newFeedback.rating,
  ];
  const average = ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length;
  const movie = await MovieModel.findByIdAndUpdate(
    id,
    {
      $set: { averageRating: average },
      $push: { feedBack: newFeedback },
    },
    { new: true },
  );
  if (!movie) throw new Error("This movie does not exist");

  return {
    id: movie._id.toString(),
    movieName: movie.movieName,
  };
}

export async function Delete(_: void, args: any): Promise<DeleteResponse> {
  const { id } = args;

  const movie = await MovieModel.findByIdAndDelete(id);
  if (!movie) throw new Error("This movie does not exists");

  return { response: true };
}

export async function getAllSortedMovies(_: void, args: any): Promise<Movie[]> {
  const sortFields =
    typeof args.type === "string"
      ? args.type
          .split(",")
          .map((field: string) => field.trim())
          .filter(Boolean)
          .join(" ")
      : "";
  const query = MovieModel.find();
  if (sortFields) query.sort(sortFields);
  return query.exec();
}

export async function getMovie(_: void, args: any): Promise<Movie> {
  const { id } = args;
  const movie: any = await MovieModel.findById(id);
  return movie;
}
