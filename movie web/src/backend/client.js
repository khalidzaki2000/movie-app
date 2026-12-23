import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

const client = new ApolloClient({
  link: new HttpLink({
    uri: import.meta.env.VITE_GRAPHQL_URI ?? "http://localhost:3000/",
    fetch: (uri, options) => {
      const headers = new Headers(options.headers);
      const token = localStorage.getItem("token");
      if (token) headers.set("authorization", `Bearer ${token}`);
      return fetch(uri, { ...options, headers });
    },
  }),
  cache: new InMemoryCache({
    addTypename: false,
  }),
});

export default client;
