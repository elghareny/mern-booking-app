/** @format */

import express, {Request, Response} from "express";
import {param, validationResult} from "express-validator";
import Stripe from "stripe";
import verifyToken from "../middleware/auth";
import Hotel from "../models/hotel";
import {TBooking, TSearchHotels} from "../shared/types";

const stripe = new Stripe(process.env.STRIPE_API_KEY as string);

const router = express.Router();

router.get("/search", async (req: express.Request, res: express.Response) => {
	try {
		const query = constructSearchQuery(req.query);

		let sortOptions = {};
		switch (req.query.sortOptions) {
			case "starRatings":
				sortOptions = {starRating: -1};
				break;
			case "pricePerNightAsc":
				sortOptions = {pricePerNight: 1};
				break;
			case "pricePerNightDesc":
				sortOptions = {pricePerNight: -1};
				break;
		}
		const pageSize = 5;
		const pageNumber = parseInt(
			req.query.page ? req.query.page.toString() : "1",
		);
		const skip = (pageNumber - 1) * pageSize;

		const hotels = await Hotel.find(query)
			.sort(sortOptions)
			.skip(skip)
			.limit(pageSize);
		const total = await Hotel.countDocuments(query);

		const response: TSearchHotels = {
			data: hotels as any[],
			pagination: {
				total,
				page: pageNumber,
				pages: Math.ceil(total / pageSize),
			},
		};
		res.json(response);
	} catch (error) {
		res.status(500).json({message: "Error Fetching Hotels"});
	}
});

router.get("/", async (req: Request, res: Response) => {
	try {
		const hotels = await Hotel.find().sort("-lastUpdated");
		res.json(hotels);
	} catch (error) {
		console.log("error", error);
		res.status(500).json({message: "Error fetching hotels"});
	}
});

router.get(
	"/:id",
	[param("id", "Hotel ID is required").notEmpty()],
	async (req: express.Request, res: express.Response) => {
		const error = validationResult(req);
		if (!error.isEmpty()) {
			return res.status(400).json({errors: error.array()});
		}
		try {
			const hotel = await Hotel.findById(req.params.id?.toString());
			res.json(hotel);
		} catch (error) {
			res.status(500).json({message: "Error Fetching Hotels"});
		}
	},
);

router.post(
	"/:hotelId/bookings/payment-intent",
	verifyToken,
	async (req: Request, res: Response) => {
		const {numberOfNights} = req.body;
		const hotelId = req.params.hotelId;
		const hotel = await Hotel.findById(hotelId);
		if (!hotel) {
			return res.status(400).json({message: "Hotel not found"});
		}
		const totalCost = hotel.pricePerNight * numberOfNights;

		const paymentIntent = await stripe.paymentIntents.create({
			amount: totalCost * 100,
			currency: "gbp",
			metadata: {
				hotelId: hotelId as string,
				userId: req.userId,
			},
		});

		if (!paymentIntent.client_secret) {
			return res.status(500).json({message: "Error creating payment intent"});
		}

		const response = {
			paymentIntentId: paymentIntent.id,
			clientSecret: paymentIntent.client_secret.toString(),
			totalCost,
		};

		res.status(200).json(response);
	},
);

router.post(
	"/:hotelId/bookings",
	verifyToken,
	async (req: Request, res: Response) => {
		try {
			const paymentIntentId = req.body.paymentIntentId;
			const paymentIntent = await stripe.paymentIntents.retrieve(
				paymentIntentId as string,
			);
			if (!paymentIntent) {
				return res.status(400).json({message: "Payment intent not found"});
			}
			if (
				paymentIntent.metadata.hotelId !== req.params.hotelId ||
				paymentIntent.metadata.userId !== req.userId
			) {
				return res.status(400).json({message: "Payment intent data mismatch"});
			}
			if (paymentIntent.status !== "succeeded") {
				return res.status(400).json({
					message: `Payment not succeeded . status: ${paymentIntent.status}`,
				});
			}

			const newBooking: TBooking = {
				...req.body,
				userId: req.userId,
			};

			const hotel = await Hotel.findOneAndUpdate(
				{_id: req.params.hotelId},
				{
					$push: {bookings: newBooking},
				},
			);
			if (!hotel) {
				return res.status(400).json({message: "Hotel not found"});
			}
			await hotel.save();
			res.status(201).json({message: "Booking created successfully"});
		} catch (error) {
			res.status(500).json({message: "Error creating booking"});
		}
	},
);

export default router;

const constructSearchQuery = (queryParams: any) => {
	let constructQuery: any = {};
	if (queryParams.destination) {
		constructQuery.$or = [
			{
				city: new RegExp(queryParams.destination, "i"),
			},
			{
				country: new RegExp(queryParams.destination, "i"),
			},
		];
	}

	if (queryParams.adultCount) {
		constructQuery.adultCount = {
			$gte: parseInt(queryParams.adultCount),
		};
	}
	if (queryParams.childCount) {
		constructQuery.childCount = {
			$gte: parseInt(queryParams.childCount),
		};
	}

	if (queryParams.facilities) {
		constructQuery.facilities = {
			$all: Array.isArray(queryParams.facilities)
				? queryParams.facilities
				: [queryParams.facilities],
		};
	}

	if (queryParams.types) {
		constructQuery.type = {
			$in: Array.isArray(queryParams.types)
				? queryParams.types
				: [queryParams.types],
		};
	}

	if (queryParams.stars) {
		const starRatings = Array.isArray(queryParams.stars)
			? queryParams.stars.map((star: string) => parseInt(star))
			: parseInt(queryParams.stars);

		constructQuery.starRating = {
			$in: starRatings,
		};
	}

	if (queryParams.maxPrice) {
		constructQuery.pricePerNight = {
			$lte: parseInt(queryParams.maxPrice).toString(),
		};
	}

	return constructQuery;
};
