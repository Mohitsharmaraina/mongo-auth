import mongoose from "mongoose";

export async function connect() {
  try {
    mongoose.connect(process.env.MONGO_URI!);
    const connection = mongoose.connection;

    connection.on("connected", () => {
      console.log("MongoDB connected successfuly");
    });
    connection.on("error", (error) => {
      console.log("Couldn't connect to db", error);
      process.exit();
    });
  } catch (error) {
    console.error("Something went wrong", error);
  }
}
