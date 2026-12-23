import React, { useContext, useState, useEffect } from "react";
import { useMutation, useQuery } from "@apollo/client/react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import "./movie.css";
import MovieContext from "../../context/MovieContext";

import { UPDATE_MOVIE, DELETE_MOVIE, GET_MOVIE } from "../../backend/queries";
const MovieDetailView = (props) => {
  const [rating, setRating] = useState(0);
  const [hideFeedBack, setHideFeedBack] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const { currentUser } = useContext(MovieContext);
  const { id } = useParams();

  const onChangeRating = (e) => {
    setRating(e.target.value);
  };

  const onGiveFeedBack = (e) => {
    e.preventDefault();
    setHideFeedBack(true);
  };

  const { data } = useQuery(GET_MOVIE, {
    variables: { id: id },
    fetchPolicy: "network-only",
  });

  useEffect(() => {
    if (!data?.getMovie) return;

    reset({
      movieName: data.getMovie.movieName,
      duration: data.getMovie.duration,
      releaseDate: data.getMovie.releaseDate,
      actors: data.getMovie.actors.join(", "),
    });
  }, [data, reset]);

  const [DeleteMovie] = useMutation(DELETE_MOVIE, {
    onCompleted(data) {
      window.location.replace("/movies");
    },
  });

  const deleteMovie = handleSubmit(() => {
    DeleteMovie({
      variables: { id: id },
    });
  });

  const [Update] = useMutation(UPDATE_MOVIE, {
    refetchQueries: [{ query: GET_MOVIE, variables: { id } }],
    awaitRefetchQueries: true,
    onCompleted() {
      setHideFeedBack(false);
    },
  });

  const update = handleSubmit((e) => {
    let newFeedback = {
      user: currentUser,
      rating: parseInt(e.rating),
      userFeedBack: e.userFeedBack,
    };
    let feedback = [];

    feedback.push(newFeedback);
    Update({
      variables: {
        id: id,
        feedBack: feedback,
      },
    });
  });
  return (
    <div className="flex  bg-gray-200 items-center justify-center w-auto h-auto ">
      <div className="grid h-auto bg-white rounded-lg shadow-xl w-11/12 md:w-9/12 lg:w-1/2">
        <div className="flex justify-center py-4">
          <div className="flex justify-center h-48 overflow-visible w-1/2 ">
            <img
              className="rounded-3xl shadow-lg"
              src="https://www.themoviedb.org/t/p/w600_and_h900_bestv2/1LRLLWGvs5sZdTzuMqLEahb88Pc.jpg"
              alt=""
            ></img>
          </div>
        </div>
        <form onSubmit={deleteMovie}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 mt-5 mx-7">
            <div className="grid grid-cols-1">
              <label className="uppercase md:text-sm text-xs text-gray-500 text-light font-semibold">
                Movie Name
              </label>
              <input
                className="py-2 px-3 rounded-lg border-2 border-purple-300 mt-1 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                type="text"
                {...register("movieName", { required: true })}
                id="movieName"
                placeholder="Name"
                disabled
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 mt-5 mx-7">
            <div className="grid grid-cols-1">
              <label className="uppercase md:text-sm text-xs text-gray-500 text-light font-semibold">
                Duration
              </label>
              <input
                className="py-2 px-3 rounded-lg border-2 border-purple-300 mt-1 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                type="number"
                {...register("duration", { required: true })}
                id="duration"
                placeholder="duration in Hours"
                disabled
              />
            </div>
            <div className="grid grid-cols-1">
              <label className="uppercase md:text-sm text-xs text-gray-500 text-light font-semibold">
                release Date
              </label>
              <input
                className="py-2 px-3 rounded-lg border-2 border-purple-300 mt-1 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                type="text"
                {...register("releaseDate", { required: true })}
                id="releaseDate"
                disabled
              />
            </div>
          </div>

          <div className="grid grid-cols-1 mt-5 mx-7">
            <label className="uppercase md:text-sm text-xs text-gray-500 text-light font-semibold">
              actors
            </label>
            <input
              className="py-2 px-3 rounded-lg border-2 border-purple-300 mt-1 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
              type="text"
              id="actors"
              {...register("actors", { required: true })}
              placeholder="first actor, second actor,...."
              disabled
            />
          </div>

          <div className="grid grid-cols-1 mt-5 mx-7">
            <label className="uppercase md:text-sm text-xs text-gray-500 text-light font-semibold">
              comments
            </label>
            <div className="overflow-y-auto h-80 min-h-0 md:min-h-full bg-blue-200">
              {data?.getMovie &&
                data.getMovie.feedBack.map((feedback) => (
                  <div className=" bg-gray-50 my-5 px-2">
                    <h6>{`user id: ${feedback.user}`}</h6>
                    <p>{`comment: ${feedback.userFeedBack}`}</p>
                  </div>
                ))}
            </div>
          </div>

          <div className="flex items-center justify-center  md:gap-8 gap-4 pt-5 pb-5">
            {currentUser === data?.getMovie?.user && (
              <button
                type="submit"
                className="w-auto bg-gray-500 hover:bg-gray-700 rounded-lg shadow-xl font-medium text-white px-4 py-2"
              >
                Delete
              </button>
            )}

            <button
              type="button"
              onClick={(e) => onGiveFeedBack(e)}
              className="w-auto bg-purple-500 hover:bg-purple-700 rounded-lg shadow-xl font-medium text-white px-4 py-2"
            >
              Give Feedback
            </button>
          </div>
        </form>

        <form onSubmit={update}>
          {hideFeedBack && (
            <div className="grid grid-cols-2  gap-5 md:gap-8 mt-5 mx-7">
              <div className="grid grid-cols-1">
                <label className="uppercase md:text-sm text-xs text-gray-500 text-light font-semibold">
                  Rating
                </label>
                <input
                  className="py-2 px-3 rounded-lg border-2 border-purple-300 mt-1 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  type="number"
                  placeholder="Rating out of ten...."
                  onChange={onChangeRating}
                  id="rating"
                  {...register("rating", { required: true })}
                />
              </div>
              <div className="flex flex-col justify-end">
                {rating > 0 ? (
                  <div className="bg-yellow-400 text-center w-10 h-10 font-bold rounded-xl p-2">
                    {rating}
                  </div>
                ) : (
                  <div></div>
                )}
              </div>
            </div>
          )}
          {hideFeedBack && (
            <div className="grid grid-cols-1   mt-5 mx-7">
              <div className="grid grid-cols-1 ">
                <label className="uppercase md:text-sm text-xs text-gray-500 text-light font-semibold">
                  FeedBack
                </label>
                <textarea
                  className="py-2 px-3 rounded-lg border-2 border-purple-300 mt-1 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  type="text"
                  {...register("userFeedBack", { required: true })}
                  id="userFeedBack"
                  placeholder="write your FeedBack..."
                ></textarea>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 py-2 ">
                <button
                  type="submit"
                  className="grid grid-cols-1 w-3/4 bg-purple-500 hover:bg-purple-700 rounded-lg shadow-xl font-medium text-white px-4 py-2"
                >
                  Add Feedback
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
export default MovieDetailView;
