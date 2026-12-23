import { gql } from "@apollo/client";

export const ADD_MOVIE = gql`
  mutation ADD(
    $movieName: String!
    $user: String!
    $releaseDate: String!
    $duration: Float!
    $actors: [String!]!
  ) {
    ADD(
      movieName: $movieName
      user: $user
      releaseDate: $releaseDate
      duration: $duration
      actors: $actors
    ) {
      id
      movieName
    }
  }
`;
export const DELETE_MOVIE = gql`
  mutation Delete($id: String!) {
    Delete(id: $id) {
      response
    }
  }
`;

export const UPDATE_MOVIE = gql`
  mutation Update($id: String!, $feedBack: [InputFeedback]!) {
    Update(id: $id, feedBack: $feedBack) {
      id
      movieName
    }
  }
`;
export const GET_USERS = gql`
  query getAllUsers {
    getAllUsers {
      id
      username
    }
  }
`;

export const GET_MOVIE = gql`
  query getMovie($id: String) {
    getMovie(id: $id) {
      id
      movieName
      user
      releaseDate
      duration
      actors
      averageRating
      feedBack {
        user
        rating
        userFeedBack
      }
    }
  }
`;

export const GET_MOVIES = gql`
  query getAllSortedMovies($type: String) {
    getAllSortedMovies(type: $type) {
      id
      movieName
      user
      releaseDate
      duration
      actors
      averageRating
      feedBack {
        user
        rating
        userFeedBack
      }
    }
  }
`;

export const LOGIN = gql`
  mutation Login($username: String!, $password: String!) {
    login(username: $username, password: $password) {
      token
      id
    }
  }
`;

export const SignUp = gql`
  mutation Register($username: String!, $password: String!) {
    register(username: $username, password: $password) {
      id
      username
    }
  }
`;

export const GET_CURRENT_USER = gql`
  query currentUser {
    currentUser {
      id
      username
    }
  }
`;
