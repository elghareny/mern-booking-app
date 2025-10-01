/** @format */

import type {TDetailsHotel} from "@/types/hotel";
import {AiFillStar} from "react-icons/ai";
import {Link} from "react-router-dom";
import {Button} from "./ui/button";

const SearchResultCard = ({hotel}: {hotel: TDetailsHotel}) => {
	return (
		<div className='grid grid-cols-1 xl:grid-cols-[2fr_3fr] border border-border rounded-lg p-6 gap-6'>
			<div className='w-full h-[300px]'>
				<img
					src={hotel.imageUrls[0]}
					alt={hotel.imageUrls[0]}
					className='w-full h-full object-cover object-center'
				/>
			</div>
			<div className='grid grid-rows-[1fr_2fr_1fr]'>
				<div>
					<div className='flex items-center'>
						<span className='flex'>
							{Array.from({length: hotel.starRating}).map((_, index) => (
								<AiFillStar
									key={index}
									className='fill-chart-4'
								/>
							))}
						</span>
						<span className='ml-1 text-sm'>{hotel?.type}</span>
					</div>
					<Link
						to={`/detail/${hotel._id}`}
						className='text-xl font-bold cursor-pointer'>
						{hotel?.name}
					</Link>
				</div>
				<div>
					<div className='line-clamp-4'>{hotel?.description}</div>
				</div>
				<div className='grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-0 items-end whitespace-nowrap'>
					<div className='flex gap-1 items-center'>
						{hotel?.facilities.slice(0, 3).map((facility) => (
							<span
								key={facility}
								className='bg-border p-2 rounded-lg font-bold text-xs whitespace-nowrap '>
								{facility}
							</span>
						))}
						<span className='text-sm'>
							{hotel?.facilities.length > 3 &&
								`+${hotel?.facilities.length - 3} more`}
						</span>
					</div>
					<div className='flex flex-col sm:items-end sm:gap-1'>
						<span className='font-bold'>€{hotel?.pricePerNight} per night</span>
						<Button className='p-0 py-0'>
							<Link
								className='px-4 py-2 rounded-sm'
								to={`/detail/${hotel._id}`}>
								View More
							</Link>
						</Button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SearchResultCard;
