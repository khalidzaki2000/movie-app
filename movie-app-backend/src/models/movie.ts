import mongoose, { Schema } from "mongoose";

export const FeedBackSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  rating: {
    type: Number,
  },
  userFeedBack: {
    type: String,
  },
});

export interface Feedback {
  user: Schema.Types.ObjectId;
  rating: number;
  userFeedBack: string;
}

export interface Movie {
  user: mongoose.Types.ObjectId;
  movieName: string;
  releaseDate: string;
  duration: number;
  actors: string[];
  averageRating: number;
  feedBack: Feedback[];
}

const MovieSchema = new mongoose.Schema(
  {
    movieName: { type: String, required: true },
    releaseDate: { type: String, required: true },
    duration: { type: Number, required: true },
    actors: { type: [String], required: true },
    averageRating: { type: Number, required: true },
    feedBack: [FeedBackSchema],
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  {
    versionKey: false,
  },
);

export const MovieModel = mongoose.model<Movie>("Movie", MovieSchema, "Movies");
