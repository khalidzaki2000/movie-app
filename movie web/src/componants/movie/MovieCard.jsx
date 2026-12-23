import React from "react";
import { Link } from "react-router-dom";

const MovieCard = (Props) => {
  /* to={`/SineUp/${}`}*/
  return (
    <div className=" flex flex-col justify-center sm:py-20">
      <div className="py-3 sm:max-w-xl sm:mx-auto">
        <div className="bg-white shadow-lg border-gray-100 min-h-80	 border sm:rounded-3xl p-8 flex space-x-8">
          <div className="h-48 overflow-visible w-1/2">
            <img
              className="rounded-3xl shadow-lg"
              src="https://www.themoviedb.org/t/p/w600_and_h900_bestv2/1LRLLWGvs5sZdTzuMqLEahb88Pc.jpg"
              alt=""
            ></img>
          </div>
          <div className="flex flex-col w-1/2 space-y-4 ">
            <div className="flex flex-col items-start">
              <h2 className="text-lg font-bold ">{Props.name}</h2>
              <div className="bg-yellow-400 font-bold rounded-xl p-2">
                {Props.averageRating}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-400">Movie</div>
              <div className="text-lg text-gray-800">{Props.releaseDate}</div>
            </div>
            <div>
              <div className="text-sm text-gray-400">Duration :</div>
              <Link className="badge bg-purple-500 text-blue-100 rounded px-1 text-md font-bold cursor-pointer">
                {`${Props.durarion} h`}
              </Link>
            </div>

            <div className="flex items-end justify-end  ">
              <Link
                className="badge bg-yellow-100  rounded px-1 text-sm font-bold cursor-pointer"
                to={`/movie/${Props.id}`}
              >
                VIEW Details &gt;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
