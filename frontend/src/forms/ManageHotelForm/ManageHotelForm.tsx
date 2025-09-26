/** @format */

import {Button} from "@/components/ui/button";
import type {TDetailsHotel, THotel} from "@/types/hotel";
import {useEffect} from "react";
import {FormProvider, useForm} from "react-hook-form";
import spinner from "../../assets/svg/spinner.svg";
import DetailsSection from "./DetailsSection";
import FacilitiesSection from "./FacilitiesSection";
import GuestsSection from "./GuestsSection";
import ImagesSection from "./ImagesSection";
import TypeSection from "./TypeSection";

type props = {
	onSave: (hotelFormData: FormData) => void;
	setIsLoading: (isLoading: boolean) => void;
	isLoading: boolean;
	hotel?: TDetailsHotel;
};
const ManageHotelForm = ({onSave, setIsLoading, isLoading, hotel}: props) => {
	const formMethods = useForm<THotel>();
	const {handleSubmit, reset} = formMethods;

	const onSubmit = handleSubmit((data: THotel) => {
		setIsLoading(true);
		const formData = new FormData();
		if (hotel) {
			formData.append("hotelId", hotel._id);
		}
		formData.append("name", data.name);
		formData.append("city", data.city);
		formData.append("country", data.country);
		formData.append("description", data.description);
		formData.append("type", data.type);
		formData.append("pricePerNight", data.pricePerNight.toString());
		formData.append("starRating", data.starRating.toString());
		formData.append("adultCount", data.adultCount.toString());
		formData.append("childCount", data.childCount.toString());

		data.facilities.forEach((facility, index) => {
			formData.append(`facilities[${index}]`, facility);
		});

		if (data.imageUrls) {
			data.imageUrls.forEach((url, index) => {
				formData.append(`imageUrls[${index}]`, url);
			});
		}

		Array.from(data.imageFiles).forEach((file) => {
			formData.append(`imageFiles`, file);
		});

		onSave(formData);
	});

	useEffect(() => {
		reset(hotel);
	}, [hotel, reset]);
	return (
		<FormProvider {...formMethods}>
			<form
				className='flex flex-col gap-10'
				onSubmit={onSubmit}>
				<DetailsSection />
				<TypeSection />
				<FacilitiesSection />
				<GuestsSection />
				<ImagesSection />
				<Button
					type='submit'
					disabled={isLoading}>
					{isLoading && (
						<img
							src={spinner}
							alt='spinner'
							className='w-4 h-4 mr-2'
						/>
					)}
					Save
				</Button>
			</form>
		</FormProvider>
	);
};

export default ManageHotelForm;
