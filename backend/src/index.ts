/** @format */

import {v2 as cloudinary} from "cloudinary";
import cookieParser from "cookie-parser";
import cors from "cors";
import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import path from "path";
import authRoutes from "./routes/auth";
import hotelRoutes from "./routes/hotels";
import bookingRoute from "./routes/my-bookings";
import myHotelRoutes from "./routes/my-hotels";
import userRoutes from "./routes/users";

cloudinary.config({
	cloud_name: process.env.CLOUDINARY_CLOUD_NAME as string,
	api_key: process.env.CLOUDINARY_API_KEY as string,
	api_secret: process.env.CLOUDINARY_API_SECRET as string,
});
mongoose.connect(process.env.MONGODB_CONNECTION_STRING as string).then(() => {
	console.log("Connected to database: ", process.env.MONGODB_CONNECTION_STRING);
});

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(
	cors({
		origin: process.env.FRONTEND_URL,
		credentials: true,
	}),
);

app.use(express.static(path.join(__dirname, "../../frontend/dist")));

app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/my-hotels", myHotelRoutes);
app.use("/api/hotels", hotelRoutes);
app.use("/api/my-bookings", bookingRoute);

// app.get("*", (req, res) => {
// 	res.sendFile(path.join(__dirname, "../../frontend/dist/index.html"));
// });

app.listen(7000, () => {
	console.log("Server is running on http://localhost:7000");
});
