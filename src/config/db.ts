import mongoose from "mongoose";
import colors from 'colors'
import User from "../models/User";


export async function connectDB(){
  try {
    const { connection } = await mongoose.connect(process.env.DB_URL);
    const URL = `${connection.host}:${connection.port}`;
    console.log(colors.magenta.bold(`MongoDB connected in:,${URL}`));
  } catch (error) {
    console.error(
      colors.bgRed.white.bold.italic(`Error connecting to MongoDB:,
      error?.message || Unknown error
    `));
    process.exit(1);
  }
}
