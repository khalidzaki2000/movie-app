import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

export interface TestMongoConn {
  mongod: MongoMemoryServer;
  db: mongoose.Connection;
}
async function getMongoConnection(): Promise<TestMongoConn> {
  const mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  return {
    db: mongoose.connection,
    mongod,
  };
}

export async function beforeEach() {
  return await getMongoConnection();
}

export async function afterEach({ db, mongod }: TestMongoConn) {
  await db.close();
  await mongod.stop();
}
