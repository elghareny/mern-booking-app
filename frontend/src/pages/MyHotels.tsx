/** @format */

import {Button} from "@/components/ui/button";
import {useQuery} from "@tanstack/react-query";
import {BiHotel, BiMoney, BiStar} from "react-icons/bi";
import {BsBuilding, BsMap} from "react-icons/bs";
import {Link} from "react-router-dom";
import * as apiHotel from "../api/api-hotel";

const MyHotels = () => {
	const {data: hotelData} = useQuery({
		queryKey: ["fetchMyHotels"],
		queryFn: () => {
			return apiHotel.fetchMyHotels();
		},
	});

	if (!hotelData) {
		return <span>No Hotels Found</span>;
	}

	return (
		<div className='space-y-4'>
			<span className='flex items-center justify-between'>
				<h1 className='text-2xl font-bold'>My Hotels</h1>
				<Button className='p-0 py-0'>
					<Link
						className='px-4 py-2 rounded-sm'
						to={"/add-hotel"}>
						Add Hotel
					</Link>
				</Button>
			</span>
			<div className='grid grid-cols-1 gap-4'>
				{hotelData &&
					hotelData.map((hotel) => {
						return (
							<div
								key={hotel._id}
								className='flex flex-col justify-between border border-border rounded-md p-4 gap-4'>
								<h2 className='text-xl font-bold'>{hotel.name}</h2>
								<div className='whitespace-pre-line '>{hotel.description}</div>
								<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 text-sm'>
									<div className='border border-border rounded-sm p-3 flex items-center'>
										<BsMap className='mr-2 text-destructive' />
										{hotel.city}, {hotel.country}
									</div>
									<div className='border border-border rounded-sm p-3 flex items-center'>
										<BsBuilding className='mr-2 text-destructive' />
										{hotel.type}
									</div>
									<div className='border border-border rounded-sm p-3 flex items-center'>
										<BiMoney className='mr-2 text-destructive' />€
										{hotel.pricePerNight} per night
									</div>
									<div className='border border-border rounded-sm p-3 flex items-center'>
										<BiHotel className='mr-2 text-destructive' />
										{hotel.adultCount} adults, {hotel.childCount} children
									</div>
									<div className='border border-border rounded-sm p-3 flex items-center'>
										<BiStar className='mr-2 text-destructive' />
										{hotel.starRating} Star Rating
									</div>
								</div>
								<span className='flex justify-end'>
									<Button className='p-0 py-0'>
										<Link
											className='px-4 py-2 rounded-sm'
											to={`/edit-hotel/${hotel._id}`}>
											View Details
										</Link>
									</Button>
								</span>
							</div>
						);
					})}
			</div>
		</div>
	);
};

export default MyHotels;
