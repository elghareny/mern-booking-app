/** @format */

import FacilitiesFilter from "@/components/FacilitiesFilter";
import HotelTypesFilter from "@/components/HotelTypesFilter";
import Pagination from "@/components/Pagination";
import PriceFilter from "@/components/SearchFilter";
import SearchResultCard from "@/components/SearchResultCard";
import StarRatingFilter from "@/components/StarRatingFilter";
import {useSearchContext} from "@/context/SearchContext";
import {useQuery} from "@tanstack/react-query";
import {useState} from "react";
import * as apiHotel from "../api/api-hotel";

const Search = () => {
	const search = useSearchContext();
	const [page, setPage] = useState<number>(1);
	const [selectedStars, setSelectedStars] = useState<string[]>([]);

	const [selectedHotelTypes, setSelectedHotelTypes] = useState<string[]>([]);
	const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);
	const [selectedPrice, setSelectedPrice] = useState<number | undefined>();
	const [sortOptions, setSortOptions] = useState<string>("");

	const searchParams = {
		destination: search.destination,
		checkIn: search.checkIn.toISOString(),
		checkOut: search.checkOut.toISOString(),
		adultCount: search.adultCount.toString(),
		childCount: search.childCount.toString(),
		page: page.toString(),
		stars: selectedStars,
		types: selectedHotelTypes,
		facilities: selectedFacilities,
		maxPrice: selectedPrice?.toString(),
		sortOptions,
	};
	const {data: hotelData} = useQuery({
		queryKey: ["searchHotels", searchParams],
		queryFn: () => apiHotel.searchHotels(searchParams),
	});

	const handelStarsChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const starRating = event.target.value;
		setSelectedStars((prev) =>
			event.target.checked
				? [...prev, starRating]
				: prev.filter((star) => star !== starRating),
		);
	};

	const handleHotelTypeChange = (
		event: React.ChangeEvent<HTMLInputElement>,
	) => {
		const hotelType = event.target.value;

		setSelectedHotelTypes((prevHotelTypes) =>
			event.target.checked
				? [...prevHotelTypes, hotelType]
				: prevHotelTypes.filter((hotel) => hotel !== hotelType),
		);
		console.log(event.target.value);
		console.log(selectedHotelTypes);
	};

	const handleFacilityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const facility = event.target.value;

		setSelectedFacilities((prevFacilities) =>
			event.target.checked
				? [...prevFacilities, facility]
				: prevFacilities.filter((prevFacility) => prevFacility !== facility),
		);
	};

	return (
		<div className='grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-4'>
			<div className='rounded-lg border border-border p-5 h-fit lg:sticky '>
				<div className='space-y-2'>
					<h3 className='text-lg font-semibold border-b border-border pb-2'>
						Filter by:
					</h3>
					<StarRatingFilter
						selectedStars={selectedStars}
						onChange={handelStarsChange}
					/>
					<HotelTypesFilter
						selectedHotelTypes={selectedHotelTypes}
						onChange={handleHotelTypeChange}
					/>
					<FacilitiesFilter
						selectedFacilities={selectedFacilities}
						onChange={handleFacilityChange}
					/>
					<PriceFilter
						selectedPrice={selectedPrice}
						onChange={setSelectedPrice}
					/>
				</div>
			</div>
			<div className='flex flex-col gap-4'>
				<div className='flex justify-between items-center'>
					<span className='text-xl font-bold'>
						{hotelData?.data.length} Hotels found
						{search.destination ? `in ${search.destination}` : ""}
					</span>
					<select
						value={sortOptions}
						onChange={(event) => setSortOptions(event.target.value)}
						className='p-2 border rounded-md'>
						<option value=''>Sort By</option>
						<option value='starRatings'>Star Rating</option>
						<option value='pricePerNightAsc'>
							Price Per Night (low to high)
						</option>
						<option value='pricePerNightDesc'>
							Price Per Night (high to low)
						</option>
					</select>
				</div>
				{hotelData?.data.map((hotel) => (
					<SearchResultCard
						key={hotel._id}
						hotel={hotel}
					/>
				))}
				<div>
					<Pagination
						page={hotelData?.pagination.page || 1}
						pages={hotelData?.pagination.pages || 1}
						onPageChange={(page) => setPage(page)}
					/>
				</div>
			</div>
		</div>
	);
};

export default Search;
