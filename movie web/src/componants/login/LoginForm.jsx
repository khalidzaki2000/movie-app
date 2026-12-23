import React, { useState } from "react";
import "./Login.css";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

import { LOGIN } from "../../backend/queries";
import { useMutation } from "@apollo/client/react";

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  /*const onSubmit = handleSubmit((e) => {
    console.log(e);
  });*/

  const [errorMessage, seterrorMessage] = useState("");
  const [userLogin] = useMutation(LOGIN, {
    onCompleted(data) {
      localStorage.setItem("currentUser", data.login.id);
      localStorage.setItem("token", data.login.token);
      window.location.replace("/movies");
    },
    onError(error) {
      seterrorMessage(error.message);
      setTimeout(() => {
        seterrorMessage();
      }, 5000);
    },
  });
  const onSubmit = handleSubmit((e) => {
    userLogin({ variables: { ...e } });
  });

  return (
    <div className="body-bg min-h-screen pt-12 md:pt-20 pb-6 px-2 md:px-0">
      <div></div>

      <header className="max-w-lg mx-auto">
        <h1 className="text-4xl font-bold text-white text-center">Movies app</h1>
      </header>

      <main className="bg-white max-w-lg mx-auto p-8 md:p-12 my-10 rounded-lg shadow-2xl">
        <section>
          <h3 className="font-bold text-2xl">Welcome to movies</h3>
          <p className="text-gray-600 pt-2">Sign in to your account.</p>
        </section>

        <section className="mt-10">
          <form className="flex flex-col" onSubmit={onSubmit}>
            <div className="mb-6 pt-3 rounded bg-gray-200">
              <label
                className="block text-gray-700 text-sm font-bold mb-2 ml-3"
                htmlFor="username"
              >
                user Name
              </label>
              <input
                {...register("username", { required: true })}
                type="text"
                id="username"
                className="bg-gray-200 rounded w-full text-gray-700 focus:outline-none border-b-4 border-gray-300 focus:border-purple-600 transition duration-500 px-3 pb-3"
              ></input>
              {errors.email && errors.email.error}
            </div>
            <div className="mb-6 pt-3 rounded bg-gray-200">
              <label
                className="block text-gray-700 text-sm font-bold mb-2 ml-3"
                htmlFor="password"
              >
                Password
              </label>
              <input
                {...register("password", { required: true })}
                type="password"
                id="password"
                className="bg-gray-200 rounded w-full text-gray-700 focus:outline-none border-b-4 border-gray-300 focus:border-purple-600 transition duration-500 px-3 pb-3"
              ></input>
              <span> {errors.password && "password is wrong"}</span>
            </div>

            <button
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded shadow-lg hover:shadow-xl transition duration-200"
              type="submit"
            >
              Sign In
            </button>
          </form>
          {errorMessage && (
            <div
              className="bg-red-100 border-l-4 border-red-500 text-orange-700 p-4 my-2 py-2"
              role="alert"
            >
              <p className="font-bold">Be Warned</p>
              <p>{errorMessage}</p>
            </div>
          )}
        </section>
      </main>

      <div className="max-w-lg mx-auto text-center mt-12 mb-6">
        <p className="text-white">
          Don't have an account?{" "}
          <Link to={`/SineUp`} className="font-bold hover:underline">
            Sign up
          </Link>
          .
        </p>
      </div>
    </div>
  );
};
export default LoginForm;
