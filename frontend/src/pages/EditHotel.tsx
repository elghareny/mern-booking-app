/** @format */

import {useAppContext} from "@/context/AppContext";
import ManageHotelForm from "@/forms/ManageHotelForm/ManageHotelForm";
import {useMutation, useQuery} from "@tanstack/react-query";
import {useState} from "react";
import {useParams} from "react-router-dom";
import * as apiHotel from "../api/api-hotel";

const EditHotel = () => {
	const [isLoading, setIsLoading] = useState(false);
	const {hotelId} = useParams();
	const {showToast} = useAppContext();
	const {data: hotel} = useQuery({
		queryKey: ["fetchMyHotelById"],
		queryFn: () => {
			return apiHotel.fetchMyHotelById(hotelId || "");
		},
		enabled: !!hotelId,
	});

	const {mutate} = useMutation({
		mutationFn: apiHotel.updateMyHotelById,
		onSuccess: () => {
			showToast({message: "Hotel Updated Successfully!", type: "SUCCESS"});
			setIsLoading(false);
		},
		onError: () => {
			showToast({message: "Hotel update failed", type: "ERROR"});
			setIsLoading(false);
		},
	});

	const handleSave = (hotelFormData: FormData) => {
		mutate(hotelFormData);
	};

	return (
		<ManageHotelForm
			hotel={hotel}
			onSave={handleSave}
			isLoading={isLoading}
			setIsLoading={setIsLoading}
		/>
	);
};

export default EditHotel;
