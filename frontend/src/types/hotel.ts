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

export type TDetailsHotel = {
	_id: string;
	userId: string;
	name: string;
	city: string;
	country: string;
	description: string;
	type: string;
	adultCount: number;
	childCount: number;
	facilities: string[];
	pricePerNight: number;
	starRating: number;
	imageUrls: string[];
	lastUpdated: Date;
	bookings: TBooking[];
};

export type TBooking = {
	_id: string;
	userId: string;
	firstName: string;
	lastName: string;
	email: string;
	checkIn: Date;
	checkOut: Date;
	adultCount: number;
	childCount: number;
	totalCost: number;
};

export type TSearchHotels = {
	data: TDetailsHotel[];
	pagination: {
		total: number;
		page: number;
		pages: number;
	};
};

export type TSearchParams = {
	destination?: string;
	checkIn?: string;
	checkOut?: string;
	adultCount?: string;
	childCount?: string;
	page?: string;
	facilities?: string[];
	types?: string[];
	stars?: string[];
	maxPrice?: string;
	sortOptions?: string;
};

export type TPaymentIntentResponse = {
	paymentIntentId: string;
	clientSecret: string;
	totalCost: number;
};
