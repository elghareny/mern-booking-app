/** @format */

import cloudinary from "cloudinary";
import express, {Request, Response} from "express";
import {body} from "express-validator";
import multer from "multer";
import verifyToken from "../middleware/auth";
import Hotel, {THotel} from "../models/hotel";

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({
	storage: storage,
	limits: {
		fileSize: 5 * 1024 * 1024,
	},
});

router.post(
	"/",
	verifyToken,
	[
		body("name", "Name is required").notEmpty().isString(),
		body("city", "City is required").notEmpty().isString(),
		body("country", "Country is required").notEmpty().isString(),
		body("description", "Description is required").notEmpty().isString(),
		body("type", "Type is required").notEmpty().isString(),
		body("facilities", "Facilities are required").notEmpty().isArray(),
		body("pricePerNight", "Price Per Night is required").notEmpty().isNumeric(),
	],
	upload.array("imageFiles", 6),
	async (req: Request, res: Response) => {
		try {
			const imageFiles = req.files as Express.Multer.File[];
			const newHotel: THotel = req.body;
			const uploadPromises = imageFiles.map(async (image) => {
				const b64 = Buffer.from(image.buffer).toString("base64");
				let dataURI = "data:" + image.mimetype + ";base64," + b64;
				const response = await cloudinary.v2.uploader.upload(dataURI);
				return response.url;
			});
			const imageUrls = await Promise.all(uploadPromises);
			newHotel.imageUrls = imageUrls;
			newHotel.lastUpdated = new Date();
			newHotel.userId = req.userId;

			const hotel = new Hotel(newHotel);
			await hotel.save();

			res.status(201).json({message: "Hotel created successfully", hotel});
		} catch (error) {
			console.log("Error Creating Hotel", error);
			res.status(500).json({message: "Error Creating Hotel"});
		}
	},
);

router.get("/", verifyToken, async (req: Request, res: Response) => {
	try {
		const hotels = await Hotel.find({userId: req.userId});
		res.status(200).json(hotels);
	} catch (error) {
		res.status(500).json({message: "Error Fetching Hotels"});
	}
});

export default router;
