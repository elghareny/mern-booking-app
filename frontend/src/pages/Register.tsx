/** @format */

import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {useAppContext} from "@/context/AppContext";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {Eye, EyeClosed} from "lucide-react";
import {useState} from "react";
import {useForm} from "react-hook-form";
import {useNavigate} from "react-router-dom";
import * as apiClient from "../api/api-client";
import spinner from "../assets/svg/spinner.svg";
import type {TRegisterFormData} from "../types/user";

const inputsName: {label: string; name: keyof TRegisterFormData}[] = [
	{label: "First Name", name: "firstName"},
	{label: "Last Name", name: "lastName"},
];
const inputsDetails: {label: string; name: keyof TRegisterFormData}[] = [
	{label: "Email", name: "email"},
	{label: "Password", name: "password"},
	{label: "Confirm Password", name: "confirmPassword"},
];
const Register = () => {
	const navigate = useNavigate();
	const {showToast} = useAppContext();
	const [loading, setLoading] = useState(false);
	const [showPassword, setShowPassword] = useState({
		password: true,
		confirmPassword: true,
	});

	const {
		register,
		watch,
		handleSubmit,
		formState: {errors},
	} = useForm<TRegisterFormData>();

	const queryClient = useQueryClient();
	const mutation = useMutation({
		mutationFn: apiClient.register,
		onSuccess: async () => {
			queryClient.invalidateQueries({
				queryKey: ["validateToken"],
			});
			showToast({message: "Registration successful!", type: "SUCCESS"});
			setLoading(false);
			navigate("/");
		},
		onError: (error: Error) => {
			showToast({
				message: "Registration failed: " + error.message,
				type: "ERROR",
			});
			setLoading(false);
		},
	});

	const onSubmit = handleSubmit((data: TRegisterFormData) => {
		setLoading(true);
		mutation.mutate(data);
	});
	return (
		<form
			className='flex flex-col gap-1'
			onSubmit={onSubmit}>
			<h2 className='text-xl font-bold mb-6'>Create An Account</h2>
			<div className='flex flex-col md:flex-row gap-4'>
				{inputsName.map((input) => {
					return (
						<Label
							key={input.name}
							className='text-sm font-bold flex flex-col gap-1 items-start flex-1'
							htmlFor={input.name}>
							{input.label}
							<Input
								id={input.name}
								className='font-normal'
								{...register(input.name, {
									required: `${input.label} is required`,
								})}
							/>
							<span className='text-destructive h-5'>
								{errors[input.name]?.message}
							</span>
						</Label>
					);
				})}
			</div>
			{inputsDetails.map((input) => {
				return (
					<Label
						key={input.name}
						className='relative text-sm font-bold flex flex-col gap-1 items-start flex-1'
						htmlFor={input.name}>
						{input.label}
						<Input
							id={input.name}
							type={
								input.name === "email"
									? "email"
									: showPassword[input.name as "password" | "confirmPassword"]
									? "password"
									: "text"
							}
							className='font-normal'
							{...register(input.name, {
								required: `${input.label} is required`,
								pattern:
									input.name === "email"
										? /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i
										: undefined,
								minLength:
									input.name === "password"
										? {
												value: 6,
												message: "Password must be at least 6 characters",
										  }
										: undefined,
								validate:
									input.name === "confirmPassword"
										? (value) => {
												if (!value) {
													return "Confirm password is required";
												} else if (watch("password") !== value) {
													return "Passwords do not match";
												}
										  }
										: undefined,
							})}
						/>
						{input.name !== "email" && (
							<div
								className='absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer z-10'
								onClick={() => {
									setShowPassword({
										...showPassword,
										[input.name as "password" | "confirmPassword"]:
											!showPassword[
												input.name as "password" | "confirmPassword"
											],
									});
								}}>
								{showPassword[input.name as "password" | "confirmPassword"] ? (
									<EyeClosed />
								) : (
									<Eye />
								)}
							</div>
						)}
						<span className='text-destructive h-5'>
							{errors[input.name]?.message}
						</span>
					</Label>
				);
			})}

			<Button
				className='mt-2'
				type='submit'
				disabled={loading}>
				{loading && (
					<img
						src={spinner}
						alt='spinner'
						className='w-4 h-4 mr-2'
					/>
				)}
				Create Account
			</Button>
		</form>
	);
};

export default Register;
