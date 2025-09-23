/** @format */

import {Label} from "@/components/ui/label";
import {hotelFacilities} from "@/config/hotel-options-config";
import type {THotel} from "@/types/hotel";
import {useFormContext} from "react-hook-form";

const FacilitiesSection = () => {
	const {
		register,
		formState: {errors},
	} = useFormContext<THotel>();
	return (
		<div>
			<h2 className='text-xl font-bold mb-3'>Facilities</h2>
			<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3'>
				{hotelFacilities.map((facility) => {
					return (
						<Label
							key={facility}
							className='text-sm flex gap-1 text-center'>
							<input
								type='checkbox'
								value={facility}
								{...register("facilities", {
									validate: (value) => {
										if (value && value.length > 0) {
											return true;
										} else {
											return "At least one facility is required";
										}
									},
								})}
							/>
							{facility}
						</Label>
					);
				})}
			</div>
			<span className='text-destructive h-5'>{errors.facilities?.message}</span>
		</div>
	);
};

export default FacilitiesSection;
