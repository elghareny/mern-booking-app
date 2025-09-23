/** @format */

import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import type {THotel} from "@/types/hotel";
import {useFormContext} from "react-hook-form";

const GuestsSection = () => {
	const {
		register,
		formState: {errors},
	} = useFormContext<THotel>();
	return (
		<div>
			<h2 className='text-xl font-bold mb-3'>Guests</h2>
			<div className='grid grid-cols-1 md:grid-cols-2 gap-3 bg-ring/40 px-4 py-3 rounded-sm'>
				<Label className='relative text-sm font-bold flex flex-col gap-1 items-start flex-1'>
					Adults
					<Input
						type='number'
						className='bg-white'
						min={1}
						{...register("adultCount", {
							required: "Adult count is required",
						})}
					/>
					<span className='text-destructive h-5'>
						{errors.adultCount?.message}
					</span>
				</Label>
				<Label className='relative text-sm font-bold flex flex-col gap-1 items-start flex-1'>
					Children
					<Input
						type='number'
						className='bg-white'
						min={0}
						{...register("childCount", {
							required: "Child count is required",
						})}
					/>
					<span className='text-destructive h-5'>
						{errors.childCount?.message}
					</span>
				</Label>
			</div>
		</div>
	);
};

export default GuestsSection;
