/** @format */

import * as apiHotel from "@/api/api-hotel";
import GuestInfoForm from "@/forms/GuestInfoForm/GuestInfoForm";
import {useQuery} from "@tanstack/react-query";
import {AiFillStar} from "react-icons/ai";
import {useParams} from "react-router-dom";

function Detail() {
	const {hotelId} = useParams();
	const {
		data: hotel,
		isLoading,
		error,
	} = useQuery({
		queryKey: ["hotel"],
		queryFn: () => apiHotel.fetchHotelById(hotelId as string),
		enabled: !!hotelId,
	});

	if (isLoading) return <div>Loading...</div>;

	if (error) return <div>Error loading hotel details.</div>;

	return (
		<div className='space-y-4'>
			<div>
				<span className='flex'>
					{Array.from({length: hotel?.starRating || 0}).map((_, index) => (
						<AiFillStar
							key={index}
							className='fill-chart-4'
						/>
					))}
				</span>
				<h1 className='text-2xl font-bold'>{hotel?.name}</h1>
			</div>
			<div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4'>
				{hotel?.imageUrls.map((url) => (
					<div
						key={url}
						className='h-[250px]'>
						<img
							src={url}
							alt={url}
							className='rounded-sm w-full h-full object-cover object-center'
						/>
					</div>
				))}
			</div>
			<div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-2'>
				{hotel?.facilities.map((facility) => (
					<div
						className='p-2 border border-border rounded-sm text-center'
						key={facility}>
						{facility}
					</div>
				))}
			</div>
			<div className='grid grid-cols-1  lg:grid-cols-[2fr_1fr]'>
				<div className='whitespace-pre-line'>{hotel?.description}</div>
				<div className='h-fit'>
					<GuestInfoForm
						hotelId={hotel?._id as string}
						pricePerNight={hotel?.pricePerNight as number}
					/>{" "}
				</div>
			</div>
		</div>
	);
}

export default Detail;
