/** @format */

import {useAppContext} from "@/context/AppContext";
import ManageHotelForm from "@/forms/ManageHotelForm/ManageHotelForm";
import {useMutation} from "@tanstack/react-query";
import {useState} from "react";
import * as apiHotel from "../api/api-hotel";

const AddHotel = () => {
	const [isLoading, setIsLoading] = useState(false);
	const {showToast} = useAppContext();
	const {mutate} = useMutation({
		mutationFn: apiHotel.addMyHotel,
		onSuccess: () => {
			showToast({message: "Hotel Created Successfully!", type: "SUCCESS"});
			setIsLoading(false);
		},
		onError: (error: Error) => {
			showToast({
				message: "Hotel creation failed: " + error.message,
				type: "ERROR",
			});
			setIsLoading(false);
		},
	});
	const handleSava = (hotelFormData: FormData) => mutate(hotelFormData);
	return (
		<ManageHotelForm
			onSave={handleSava}
			setIsLoading={setIsLoading}
			isLoading={isLoading}
		/>
	);
};

export default AddHotel;
