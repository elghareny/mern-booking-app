/** @format */

import {Input} from "@/components/ui/input";
import type {THotel} from "@/types/hotel";
import {useFormContext} from "react-hook-form";

const ImagesSection = () => {
	const {
		register,
		formState: {errors},
	} = useFormContext<THotel>();
	return (
		<div>
			<h2 className='text-xl font-bold mb-3'>Images</h2>
			<div className=''>
				<Input
					type='file'
					multiple
					accept='image/*'
					className=' w-full font-normal text-destructive file:mr-3 file:bg-ring/40 file:px-4 file:py-2 file:rounded-sm file:cursor-pointer cursor-pointer '
					{...register("imageFiles", {
						validate: (imageFiles) => {
							const totalLength = imageFiles.length;
							if (totalLength === 0) {
								return "At least one image is required";
							}
							if (totalLength > 6) {
								return "Total number of images cannot exceed 6";
							}
						},
					})}
				/>
			</div>
			<span className='text-destructive h-5'>{errors.imageFiles?.message}</span>
		</div>
	);
};

export default ImagesSection;
