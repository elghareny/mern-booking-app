/** @format */

import express, {Request, Response} from "express";
import {check, validationResult} from "express-validator";
import jwt from "jsonwebtoken";
import verifyToken from "../middleware/auth";
import User from "../models/user";

const router = express.Router();

router.get("/me", verifyToken, async (req: Request, res: Response) => {
	const userId = req.userId;
	try {
		const user = await User.findById(userId);
		if (!user) {
			return res.status(400).json({message: "User not found"});
		}
		res.status(200).json(user);
	} catch (error) {
		console.error(error);
		res.status(500).json({message: "Server error"});
	}
});

router.post(
	"/register",
	[
		check("email", "Email is required").isEmail(),
		check("password", "Password is required")
			.isLength({min: 6})
			.withMessage("Password must be at least 6 characters long"),
		check("firstName", "First name is required").notEmpty().isString(),
		check("lastName", "Last name is required").notEmpty().isString(),
	],
	async (req: Request, res: Response) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			return res.status(400).json({message: errors.array()});
		}

		try {
			let user = await User.findOne({
				email: req.body.email,
			});
			if (user) {
				return res.status(400).json({message: "User already exists"});
			}

			user = new User(req.body);
			await user.save();

			const token = jwt.sign(
				{userId: user.id},
				process.env.JWT_SECRET_KEY as string,
				{
					expiresIn: "1d",
				},
			);

			res.cookie("auth_token", token, {
				httpOnly: true,
				secure: process.env.NODE_ENV === "production",
				maxAge: 24 * 60 * 60 * 1000, // 1 day
			});
			return res.status(200).send({message: "User registered successfully"});
		} catch (error) {
			console.log(error);

			return res.status(500).json({message: "Server error"});
		}
	},
);

export default router;
