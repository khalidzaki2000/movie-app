import "./App.css";
import React from "react";
import LoginForm from "./componants/login/LoginForm";
import SignUpFORM from "./componants/login/SignUpFORM";
import { Route, Routes, Navigate, BrowserRouter } from "react-router-dom";
import MovieContext from "./context/MovieContext";
import Header from "./componants/pageComponents/Header";
import MoviesDeck from "./componants/movie/MoviesDeck";
import MovieDetailView from "./componants/movie/MovieDetailView";
import AddMovie from "./componants/movie/addMovie";
import Footer from "./componants/pageComponents/Footer";
function App() {
  const userToken = localStorage.getItem("token");
  const currentUser = localStorage.getItem("currentUser");
  const values = {
    currentUser,
    userToken,
  };

  return (
    <div className="App">
      <MovieContext.Provider value={values}>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route
              path="/addMovie"
              element={userToken ? <AddMovie /> : <Navigate to="/" replace />}
            />
            <Route
              path="/movies"
              element={userToken ? <MoviesDeck /> : <Navigate to="/" replace />}
            />
            <Route
              path="/movie/:id"
              element={
                userToken ? <MovieDetailView /> : <Navigate to="/" replace />
              }
            />
            <Route path="/" element={<LoginForm />} />
            <Route path="/SineUp" element={<SignUpFORM />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </MovieContext.Provider>
    </div>
  );
}

export default App;
