/** @format */

import type {TDetailsHotel, TSearchHotels, TSearchParams} from "@/types/hotel";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

export const addMyHotel = async (hotelFormData: FormData) => {
	const response = await fetch(`${API_BASE_URL}/api/my-hotels`, {
		method: "POST",
		credentials: "include",
		body: hotelFormData,
	});

	if (!response.ok) {
		throw new Error("Failed to add hotel");
	}
	return response.json();
};

export const fetchMyHotels = async (): Promise<TDetailsHotel[]> => {
	const response = await fetch(`${API_BASE_URL}/api/my-hotels`, {
		credentials: "include",
	});
	if (!response.ok) {
		throw new Error("Failed to fetch hotels");
	}
	return response.json();
};

export const fetchMyHotelById = async (
	hotelId: string,
): Promise<TDetailsHotel> => {
	const response = await fetch(`${API_BASE_URL}/api/my-hotels/${hotelId}`, {
		credentials: "include",
	});
	if (!response.ok) {
		throw new Error("Failed to fetch hotel");
	}
	return response.json();
};

export const updateMyHotelById = async (hotelFormData: FormData) => {
	const response = await fetch(
		`${API_BASE_URL}/api/my-hotels/${hotelFormData.get("hotelId")}`,
		{
			method: "PUT",
			credentials: "include",
			body: hotelFormData,
		},
	);
	if (!response.ok) {
		throw new Error("Failed to update hotel");
	}
	return response.json();
};

export const searchHotels = async (
	searchParams: TSearchParams,
): Promise<TSearchHotels> => {
	const queryParams = new URLSearchParams();
	queryParams.append("destination", searchParams.destination || "");
	queryParams.append("checkIn", searchParams.checkIn || "");
	queryParams.append("checkOut", searchParams.checkOut || "");
	queryParams.append("adultCount", searchParams.adultCount || "");
	queryParams.append("childCount", searchParams.childCount || "");
	queryParams.append("page", searchParams.page || "");

	queryParams.append("maxPrice", searchParams.maxPrice || "");
	queryParams.append("sortOptions", searchParams.sortOptions || "");

	searchParams.facilities?.forEach((facility) =>
		queryParams.append(`facilities`, facility),
	);

	searchParams.types?.forEach((type) => queryParams.append(`types`, type));

	searchParams.stars?.forEach((star) => queryParams.append(`stars`, star));

	const response = await fetch(
		`${API_BASE_URL}/api/hotels/search?${queryParams}`,
	);
	if (!response.ok) {
		throw new Error("Failed to search hotels");
	}
	return response.json();
};
