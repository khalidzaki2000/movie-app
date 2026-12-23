import mongoose from "mongoose";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { getUserInfo } from "./auth";
import typeDefs from "./schema";
import resolvers from "./resolvers";

async function start() {
  try {
    await mongoose.connect(
      process.env.MONGO_URI ?? "mongodb://localhost:27017/movies",
    );
    console.log("Connected to DB.");

    const server = new ApolloServer({
      typeDefs,
      resolvers,
    });
    const { url } = await startStandaloneServer(server, {
      listen: { port: Number(process.env.PORT ?? 3000) },
      context: async ({ req }) => ({
        userInfo: getUserInfo(req.headers.authorization ?? ""),
      }),
    });
    console.log(`GraphQL API running at ${url}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

start();
