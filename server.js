import express from "express";
import mongoose from "mongoose"
import dotenv from "dotenv";
import connectDB from "./db.js";
import userRoutes from "./Router/users.js";

dotenv.config();

const app = express()

app.use(express.json())

app.get('/', (req, res) => res.send('Hello api!'))

connectDB();

app.use("/users", userRoutes)

app.listen(process.env.POST, () => console.log(`Example app listening at http://localhost:5000`))