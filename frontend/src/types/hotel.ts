/** @format */

export type THotel = {
	name: string;
	city: string;
	country: string;
	description: string;
	type: string;
	pricePerNight: number;
	starRating: number;
	adultCount: number;
	childCount: number;
	facilities: string[];
	imageFiles: FileList;
	imageUrls: string[];
};
