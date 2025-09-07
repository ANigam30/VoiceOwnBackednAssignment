import express = require("express");
import mongoose = require("mongoose");
import { MongoMemoryServer } from "mongodb-memory-server";
const app = express();
import router from "./route/transcription";
app.use(express.json());
app.use("/", router);
async function startDbInstance() {
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  await mongoose.connect(uri);
  console.log("Db is connected");
}

startDbInstance();
app.listen(3000, function () {
  console.log("App is listening at 3000");
});
