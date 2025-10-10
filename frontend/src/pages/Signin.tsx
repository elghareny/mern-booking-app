/** @format */

import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {useAppContext} from "@/context/AppContext";
import type {TSigninFormData} from "@/types/user";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {Eye, EyeClosed} from "lucide-react";
import {useState} from "react";
import {useForm} from "react-hook-form";
import {Link, useLocation, useNavigate} from "react-router-dom";
import * as apiClient from "../api/api-client";
import spinner from "../assets/svg/spinner.svg";

const inputsDetails: {label: string; name: keyof TSigninFormData}[] = [
	{label: "Email", name: "email"},
	{label: "Password", name: "password"},
];

const Signin = () => {
	const location = useLocation();
	const queryClient = useQueryClient();
	const {showToast} = useAppContext();
	const {
		register,
		handleSubmit,
		formState: {errors},
	} = useForm<TSigninFormData>();
	const navigate = useNavigate();
	const [loading, setLoading] = useState(false);
	const [showPassword, setShowPassword] = useState(true);

	const mutation = useMutation({
		mutationFn: apiClient.SignIn,
		onSuccess: async () => {
			queryClient.invalidateQueries({
				queryKey: ["validateToken"],
			});
			showToast({message: "Signin successful!", type: "SUCCESS"});
			setLoading(false);
			navigate(location.state?.from?.pathname || "/");
		},
		onError: (error: Error) => {
			showToast({
				message: "Signin failed, " + error.message,
				type: "ERROR",
			});
			setLoading(false);
		},
	});

	const onSubmit = handleSubmit((data: TSigninFormData) => {
		setLoading(true);
		mutation.mutate(data);
	});
	return (
		<form
			className='flex flex-col gap-1'
			onSubmit={onSubmit}>
			<h2 className='text-xl font-bold mb-6'>Login to your account</h2>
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
									: showPassword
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
							})}
						/>
						{input.name !== "email" && (
							<div
								className='absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer z-10'
								onClick={() => {
									setShowPassword((prev) => !prev);
								}}>
								{showPassword ? <EyeClosed /> : <Eye />}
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
				Sign In
			</Button>
			<span className=' mt-4'>
				Not Registered?{" "}
				<Link
					to='/register'
					className='text-destructive font-bold hover:text-destructive/70 transition underline'>
					Create a new account here.
				</Link>
			</span>
		</form>
	);
};

export default Signin;
