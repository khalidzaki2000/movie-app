import React, { useState } from "react";
import "./Login.css";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { SignUp } from "../../backend/queries";
import { useMutation } from "@apollo/client/react";

const SignUpFORM = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  /*const onSubmit = handleSubmit((e) => {
    console.log(e);
  });*/

  const [errorMessage, seterrorMessage] = useState("");
  const [successMessage, setsuccessMessage] = useState("");
  const [userSignUp, { error }] = useMutation(SignUp, {
    onCompleted(data) {
      console.log("completed!");
      setsuccessMessage("Now you can login with your new account!");
    },
    onError(error) {
      seterrorMessage(error.message);
      setTimeout(() => {
        seterrorMessage();
      }, 5000);
    },
  });
  const onSubmit = handleSubmit((e) => {
    userSignUp({ variables: { ...e } });
  });

  return (
    <div className="body-bg min-h-screen pt-12 md:pt-20 pb-6 px-2 md:px-0">
      <header className="max-w-lg mx-auto">
        <h1 className="text-4xl font-bold text-white text-center">Movies app</h1>
      </header>

      <main className="bg-white max-w-lg mx-auto p-8 md:p-12 my-10 rounded-lg shadow-2xl">
        <section>
          <h3 className="font-bold text-2xl">Welcome to movies</h3>
          <p className="text-gray-600 pt-2">Sign up.</p>
        </section>

        <section className="mt-10">
          <form className="flex flex-col" onSubmit={onSubmit}>
            <div className="mb-6 pt-3 rounded bg-gray-200">
              <label
                className="block text-gray-700 text-sm font-bold mb-2 ml-3"
                htmlFor="email"
              >
                userName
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
              {errors.password && errors.password.error}
            </div>

            <button
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded shadow-lg hover:shadow-xl transition duration-200"
              type="submit"
            >
              Sign UP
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
          {successMessage && (
            <div
              className="p-2 my-2 bg-green-500 items-center text-gray-100 leading-none lg:rounded-full flex lg:inline-flex"
              role="alert"
            >
              <span className="flex rounded-full bg-green-400 uppercase px-2 py-1 text-xs font-bold mr-3">
                success
              </span>
              <span className="font-semibold mr-2 text-left flex-auto">
                {successMessage}
              </span>
              <Link to={`/`} className="font-bold hover:underline">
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
        </section>
      </main>
    </div>
  );
};
export default SignUpFORM;
