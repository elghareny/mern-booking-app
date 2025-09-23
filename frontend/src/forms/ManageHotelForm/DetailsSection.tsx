/** @format */

import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import type {THotel} from "@/types/hotel";
import {useFormContext} from "react-hook-form";

const inputsDetails: {
	label: string;
	name?: keyof THotel;
	content?: {label: string; name: keyof THotel}[];
}[] = [
	{label: "Name", name: "name"},
	{
		label: "address",
		content: [
			{label: "City", name: "city"},
			{label: "County", name: "country"},
		],
	},
	{label: "Description", name: "description"},
	{label: "Price Per Night", name: "pricePerNight"},
];

const DetailsSection = () => {
	const {
		register,
		formState: {errors},
	} = useFormContext<THotel>();
	return (
		<div className='flex flex-col gap-4'>
			<h1 className='text-xl font-bold mb-3'>Add Hotel</h1>
			{inputsDetails.map((input) => {
				return input.content ? (
					<div
						key={input.label}
						className='flex flex-col md:flex-row gap-4'>
						{input.content?.length > 0 &&
							input.content.map((input) => (
								<Label
									key={input.name}
									className='relative text-sm font-bold flex flex-col gap-1 items-start flex-1'
									htmlFor={input.name}>
									{input.label}
									<Input
										autoComplete='on'
										id={input.name}
										type={"text"}
										className='font-normal'
										{...register(input.name, {
											required: `${input.label} is required`,
										})}
									/>
									<span className='text-destructive h-5'>
										{errors[input.name]?.message}
									</span>
								</Label>
							))}
					</div>
				) : (
					<Label
						key={input.name}
						className='relative text-sm font-bold flex flex-col gap-1 items-start flex-1'
						htmlFor={input.name}>
						{input.label}
						<Input
							autoComplete='on'
							id={input.name}
							min={input.name === "pricePerNight" ? 1 : undefined}
							type={input.name === "pricePerNight" ? "number" : "text"}
							className='font-normal'
							{...register(input.name!, {
								required: `${input.label} is required`,
								minLength:
									input.name === "starRating" || input.name === "pricePerNight"
										? {
												value: 1,
												message: `${input.label} must be at least 1 characters`,
										  }
										: undefined,
								maxLength:
									input.name === "starRating"
										? {
												value: 5,
												message: `${input.label} must be at most 5 characters`,
										  }
										: undefined,
							})}
						/>
						<span className='text-destructive h-5'>
							{errors[input.name!]?.message}
						</span>
					</Label>
				);
			})}
			<Label
				key='starRating'
				className='relative text-sm font-bold flex flex-col gap-1 items-start flex-1'>
				Star Rating
				<select
					{...register("starRating", {
						required: "Star Rating is required",
					})}
					className='w-full border rounded p-2 '
					name='starRating'
					id='starRating'>
					<option
						value=''
						className='text-sm font-bold'>
						Select as Rating
					</option>
					{[...Array(5)].map((_, index) => (
						<option
							key={index}
							value={index + 1}
							className='text-sm font-bold'>
							{index + 1}
						</option>
					))}
				</select>
			</Label>
		</div>
	);
};

export default DetailsSection;
