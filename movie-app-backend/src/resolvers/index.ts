import { currentUser, register, login } from "./auth";
import { ADD, Delete, Update, getAllSortedMovies, getMovie } from "./movie";
const resolverMap = {
  Query: {
    currentUser,
    getAllSortedMovies,
    getMovie,
  },
  Mutation: {
    login,
    register,
    ADD,
    Update,
    Delete,
  },
};

export default resolverMap;
