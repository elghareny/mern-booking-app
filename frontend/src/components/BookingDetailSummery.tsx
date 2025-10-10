/** @format */

import type {TDetailsHotel} from "@/types/hotel";

type Props = {
	checkIn: Date;
	checkOut: Date;
	numberOfNights: number;
	adultCount: number;
	childCount: number;
	hotel: TDetailsHotel;
};
function BookingDetailSummery({
	checkIn,
	checkOut,
	numberOfNights,
	adultCount,
	childCount,
	hotel,
}: Props) {
	return (
		<div className='grid gap-4 rounded-sm border border-border p-4 h-fit'>
			<h2 className='text-xl font-bold'>Your Booking Details</h2>
			<div className='border-b border-border py-2'>
				Location:{" "}
				<span className='font-bold'>{`${hotel.name} , ${hotel.city}, ${hotel.country}`}</span>
			</div>
			<div className='flex justify-between'>
				<div>
					Check-in
					<div className='font-bold'>{checkIn.toDateString()}</div>
				</div>
				<div>
					Check-out
					<div className='font-bold'>{checkOut.toDateString()}</div>
				</div>
			</div>
			<div className='border-t border-b py-2'>
				Total length of stay:{" "}
				<div className='font-bold'>{numberOfNights} nights</div>
			</div>
			<div>
				Guests:{" "}
				<span className='font-bold'>
					{adultCount} adult{adultCount > 1 ? "s" : ""}
					{childCount > 0
						? `, ${childCount} child${childCount > 1 ? "ren" : ""}`
						: ""}
				</span>
			</div>
		</div>
	);
}

export default BookingDetailSummery;
