/** @format */

import {Input} from "@/components/ui/input";
import type {THotel} from "@/types/hotel";
import {useFormContext} from "react-hook-form";

const ImagesSection = () => {
	const {
		register,
		watch,
		setValue,
		formState: {errors},
	} = useFormContext<THotel>();

	const existingImages = watch("imageUrls");

	const handleDelete = (
		event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
		imageUrl: string,
	) => {
		event.preventDefault();
		setValue(
			"imageUrls",
			existingImages.filter((url) => url !== imageUrl),
		);
	};

	return (
		<div>
			<h2 className='text-xl font-bold mb-3'>Images</h2>
			<div className=''>
				{existingImages && existingImages.length > 0 && (
					<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-3'>
						{existingImages.map((url) => (
							<div
								key={url}
								className='relative group'>
								<img
									src={url}
									alt={url}
									className='min-h-full object-cover rounded-sm'
								/>
								<button
									onClick={(event) => handleDelete(event, url)}
									className='absolute inset-0 w-full h-full flex items-center justify-center bg-primary/70 opacity-0 group-hover:opacity-100 text-accent font-bold rounded-sm cursor-pointer'>
									Delete
									<span className='absolute top-1 right-1 px-2 py-[2px] bg-destructive rounded-sm text-accent flex items-center justify-center font-bold'>
										X
									</span>
								</button>
							</div>
						))}
					</div>
				)}
				<Input
					type='file'
					multiple
					accept='image/*'
					className=' w-full font-normal text-destructive file:mr-3 file:bg-ring/40 file:px-4 file:py-2 file:rounded-sm file:cursor-pointer cursor-pointer '
					{...register("imageFiles", {
						validate: (imageFiles) => {
							const totalLength =
								imageFiles.length + (existingImages?.length || 0);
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
