/** @format */

import bcrypt from "bcryptjs";
import {verify} from "crypto";
import express, {Request, Response} from "express";
import {check, validationResult} from "express-validator";
import jwt from "jsonwebtoken";
import verifyToken from "../middleware/auth";
import User from "../models/user";

const router = express.Router();

router.post(
	"/login",
	[
		check("email", "Email is required")
			.isEmail()
			.withMessage("Invalid email address"),
		check("password", "Password is required")
			.isLength({min: 6})
			.withMessage("Password must be at least 6 characters long"),
	],
	async (req: Request, res: Response) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			return res.status(400).json({message: errors.array()});
		}

		const {email, password} = req.body;
		try {
			const user = await User.findOne({email});
			if (!user) {
				return res
					.status(400)
					.json({message: "Invalid credentials : User not found"});
			}
			const isMatch = await bcrypt.compare(password, user.password);
			if (!isMatch) {
				return res
					.status(400)
					.json({message: "Invalid credentials: Password does not match"});
			}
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

			res.status(200).json({message: "Login successful", user: {id: user.id}});
		} catch (error) {
			console.log(error);
			res.status(500).json({message: "Server error"});
		}
	},
);

router.get("/validate-token", verifyToken, (req: Request, res: Response) => {
	res.status(200).json({userId: req.userId});
});

router.post("/logout", (req: Request, res: Response) => {
	res.cookie("auth_token", "", {
		expires: new Date(0),
	});
	res.status(200).json({message: "Logout successful"});
});

export default router;
