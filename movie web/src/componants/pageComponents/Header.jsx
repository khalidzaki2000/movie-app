import React, { useContext } from "react";
import MovieContext from "../../context/MovieContext";

import { Link } from "react-router-dom";

const Header = () => {
  const doToggle = () => {
    const navToggle = document.getElementsByClassName("toggle");
    for (let i = 0; i < navToggle.length; i++) {
      navToggle.item(i).classList.toggle("hidden");
    }
  };
  const { userToken } = useContext(MovieContext);
  const LogOut = () => {
    localStorage.clear();
    window.location.replace("/");
  };

  return (
    <>
      <nav className="flex flex-wrap items-center justify-between p-5 bg-blue-200">
        <h1 className="text-3xl font-bold text-white text-center ">Movies app</h1>
        {userToken && (
          <div className="flex md:hidden">
            <button id="hamburger" onClick={doToggle}>
              <img
                className="toggle block"
                src="https://img.icons8.com/fluent-systems-regular/2x/menu-squared-2.png"
                width="40"
                height="40"
                alt="img"
              />
              <img
                className="toggle hidden"
                src="https://img.icons8.com/fluent-systems-regular/2x/close-window.png"
                width="40"
                height="40"
                alt="img"
              />
            </button>
          </div>
        )}
        {userToken && (
          <div className="toggle hidden md:flex w-full md:w-auto text-right text-bold mt-5 md:mt-0 border-t-2 border-blue-900 md:border-none">
            <Link
              to={"/addMovie"}
              className="block md:inline-block text-blue-900 hover:text-blue-500 px-3 py-3 border-b-2 border-blue-900 md:border-none"
            >
              create
            </Link>
            <Link
              to={`/movies`}
              className="block md:inline-block text-blue-900 hover:text-blue-500 px-3 py-3 border-b-2 border-blue-900 md:border-none"
            >
              Library
            </Link>
          </div>
        )}
        {userToken && (
          <button
            onClick={LogOut}
            className="  toggle hidden md:flex w-full md:w-auto px-4 py-2 text-center bg-blue-900 hover:bg-blue-500 text-white md:rounded"
          >
            Log Out
          </button>
        )}
      </nav>
    </>
  );
};
export default Header;
