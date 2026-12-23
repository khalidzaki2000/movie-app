import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";

import { useMutation } from "@apollo/client/react";
import { useForm } from "react-hook-form";
import "./movie.css";
import MovieContext from "../../context/MovieContext";

import { ADD_MOVIE, GET_MOVIES } from "../../backend/queries";

const AddMovie = () => {
  const [message, setMessage] = useState("");
  const [errorMessage, seterrorMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { currentUser } = useContext(MovieContext);
  console.log(currentUser);
  const [ADD, { data, error }] = useMutation(ADD_MOVIE, {
    onCompleted(data) {
      setMessage("movie created! you can check other movies!");
    },
    onError(error) {
      seterrorMessage(error.message);
    },
  });

  const addMovie = handleSubmit((formData) => {
    ADD({
      variables: {
        ...formData,
        user: currentUser,
        duration: parseFloat(formData.duration),
      },
      refetchQueries: [
        {
          query: GET_MOVIES,
        },
      ],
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
        <form onSubmit={addMovie}>
          <div className="grid grid-cols-1 mt-5 mx-7">
            <label className="uppercase md:text-sm text-xs text-gray-500 text-light font-semibold">
              Movie Name
            </label>
            <input
              className="py-2 px-3 rounded-lg border-2 border-purple-300 mt-1 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
              type="text"
              {...register("movieName", { required: true })}
              id="movieName"
              placeholder="Name"
            />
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
              />
            </div>
            <div className="grid grid-cols-1">
              <label className="uppercase md:text-sm text-xs text-gray-500 text-light font-semibold">
                release Date
              </label>
              <input
                className="py-2 px-3 rounded-lg border-2 border-purple-300 mt-1 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                type="Date"
                {...register("releaseDate", { required: true })}
                id="releaseDate"
                placeholder="Input 3"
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
            />
          </div>

          <div className="grid grid-cols-1 mt-5 mx-7">
            <label className="uppercase md:text-sm text-xs text-gray-400 text-light font-semibold mb-1">
              {`Upload Photo (currently unavailable)*`}
            </label>
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col border-4 border-dashed w-full h-32 hover:bg-gray-100  group">
                <div className="flex flex-col items-center justify-center pt-7">
                  <svg
                    className="w-10 h-10 text-gray-400 "
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    ></path>
                  </svg>
                  <p className="lowercase text-sm text-gray-400  pt-1 tracking-wider">
                    Select a photo
                  </p>
                </div>
                <input type="file" className="hidden" disabled />
              </label>
            </div>
          </div>

          <div className="flex items-center justify-center  md:gap-8 gap-4 pt-5 pb-5">
            <button
              type="submit"
              className="w-auto bg-purple-500 hover:bg-purple-700 rounded-lg shadow-xl font-medium text-white px-4 py-2"
            >
              Create
            </button>
          </div>
          {message && (
            <div
              className="p-2 my-2 bg-green-500 items-center text-gray-100 leading-none lg:rounded-full flex lg:inline-flex"
              role="alert"
            >
              <span className="flex rounded-full bg-green-400 uppercase px-2 py-1 text-xs font-bold mr-3">
                success
              </span>
              <span className="font-semibold mr-2 text-left flex-auto">
                {message}
              </span>
              <Link to={`/movies`} className="font-bold hover:underline">
                <svg
                  className="fill-current opacity-75 h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                >
                  <path d="M12.95 10.707l.707-.707L8 4.343 6.586 5.757 10.828 10l-4.242 4.243L8 15.657l4.95-4.95z" />
                </svg>
              </Link>
            </div>
          )}
          {errorMessage && (
            <div
              className="bg-red-100 border-l-4 border-red-500 text-orange-700 p-4 my-2 py-2"
              role="alert"
            >
              <p className="font-bold">Be Warned</p>
              <p>{errorMessage}</p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
export default AddMovie;
