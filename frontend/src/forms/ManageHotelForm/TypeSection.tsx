/** @format */

import {Label} from "@/components/ui/label";
import {hotelTypes} from "@/config/hotel-options-config";
import type {THotel} from "@/types/hotel";
import {useFormContext} from "react-hook-form";

const TypeSection = () => {
	const {
		register,
		watch,
		formState: {errors},
	} = useFormContext<THotel>();
	const typeWatch = watch("type");
	return (
		<div>
			<h2 className='text-xl font-bold mb-4'>Type</h2>
			<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 items-center'>
				{hotelTypes.map((type) => (
					<Label
						key={type}
						className={
							typeWatch === type
								? "cursor-pointer bg-chart-3/30 text-[12px] md:text-sm rounded-full px-4 py-2 font-semibold text-center"
								: "cursor-pointer bg-ring/40 text-[12px] md:text-sm rounded-full px-4 py-2 font-semibold text-center"
						}>
						<input
							type='radio'
							id={type}
							value={type}
							{...register("type", {
								required: "Type is required",
							})}
							hidden
						/>
						<span>{type}</span>
					</Label>
				))}
			</div>
			<span className='text-destructive h-5'>{errors.type?.message}</span>
		</div>
	);
};

export default TypeSection;
