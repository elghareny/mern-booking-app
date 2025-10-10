/** @format */

import cloudinary from "cloudinary";
import express, {Request, Response} from "express";
import {body} from "express-validator";
import multer from "multer";
import verifyToken from "../middleware/auth";
import Hotel from "../models/hotel";
import {THotel} from "../shared/types";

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
			const imageUrls = await uploadImages(imageFiles);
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

router.get("/:id", verifyToken, async (req: Request, res: Response) => {
	const id = req.params.id?.toString();
	try {
		const hotel = await Hotel.findOne({
			_id: id,
			userId: req.userId,
		});
		res.json(hotel);
	} catch (error) {
		res.status(500).json({message: "Error Fetching Hotels"});
	}
});

router.put(
	"/:hotelId",
	verifyToken,
	upload.array("imageFiles"),
	async (req: Request, res: Response) => {
		try {
			const updatedHotel: THotel = req.body;
			updatedHotel.lastUpdated = new Date();
			const hotel = await Hotel.findOneAndUpdate(
				{
					_id: req.params.hotelId,
					userId: req.userId,
				},
				updatedHotel,
				{new: true},
			);

			if (!hotel) {
				return res.status(404).json({message: "Hotel not found"});
			}
			const files = req.files as Express.Multer.File[];
			const updatedImageUrls = await uploadImages(files);
			hotel.imageUrls = [
				...updatedImageUrls,
				...(updatedHotel.imageUrls || []),
			];
			await hotel.save();
			res.status(201).json({message: "Hotel updated successfully", hotel});
		} catch (error) {
			res.status(500).json({message: "Error Updating Hotel"});
		}
	},
);

export default router;

async function uploadImages(imageFiles: Express.Multer.File[]) {
	const uploadPromises = imageFiles.map(async (image) => {
		const b64 = Buffer.from(image.buffer).toString("base64");
		let dataURI = "data:" + image.mimetype + ";base64," + b64;
		const response = await cloudinary.v2.uploader.upload(dataURI);
		return response.url;
	});
	const imageUrls = await Promise.all(uploadPromises);
	return imageUrls;
}
