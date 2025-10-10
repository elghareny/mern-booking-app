/** @format */

import BookingDetailSummery from "@/components/BookingDetailSummery";
import {useAppContext} from "@/context/AppContext";
import {useSearchContext} from "@/context/SearchContext";
import BookingForm from "@/forms/BookingForm/BookingForm";
import {Elements} from "@stripe/react-stripe-js";
import {useQuery} from "@tanstack/react-query";
import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import * as apiClient from "../api/api-client";
import * as apiHotel from "../api/api-hotel";

function Booking() {
	const {stripePromise} = useAppContext();
	const search = useSearchContext();
	const {hotelId} = useParams();
	const [numberOfNights, setNumberOfNights] = useState<number>(0);

	const {data: hotel} = useQuery({
		queryKey: ["fetchHotelByID", hotelId],
		queryFn: () => apiHotel.fetchHotelById(hotelId as string),
		enabled: !!hotelId,
	});
	const {data: currentUser} = useQuery({
		queryKey: ["fetchCurrentUser"],
		queryFn: apiClient.fetchCurrentUser,
	});

	const {data: paymentIntentData} = useQuery({
		queryKey: ["createPaymentIntent"],
		queryFn: () =>
			apiHotel.createPaymentIntent(
				hotelId as string,
				numberOfNights.toString(),
			),
		enabled: !!hotelId && numberOfNights > 0,
	});

	useEffect(() => {
		if (search?.checkIn && search?.checkOut) {
			const nights =
				Math.abs(search.checkOut.getTime() - search.checkIn.getTime()) /
				(1000 * 60 * 60 * 24);
			setNumberOfNights(Math.ceil(nights));
		}
	}, [search.checkIn, search.checkOut]);

	if (!hotel) {
		return <div>Not Found</div>;
	}

	return (
		<div className='grid lg:grid-cols-[1fr_2fr] gap-2'>
			<BookingDetailSummery
				checkIn={search.checkIn}
				checkOut={search.checkOut}
				adultCount={search.adultCount}
				childCount={search.childCount}
				numberOfNights={numberOfNights}
				hotel={hotel}
			/>

			{currentUser && paymentIntentData && (
				<Elements
					stripe={stripePromise}
					options={{clientSecret: paymentIntentData.clientSecret}}>
					<BookingForm
						currentUser={currentUser}
						paymentIntent={paymentIntentData}
					/>
				</Elements>
			)}
		</div>
	);
}

export default Booking;
