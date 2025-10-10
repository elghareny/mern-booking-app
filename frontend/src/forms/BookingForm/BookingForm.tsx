/** @format */

import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {useAppContext} from "@/context/AppContext";
import {useSearchContext} from "@/context/SearchContext";
import type {TPaymentIntentResponse} from "@/types/hotel";
import type {TUser} from "@/types/user";
import {CardElement, useElements, useStripe} from "@stripe/react-stripe-js";
import type {StripeCardElement} from "@stripe/stripe-js";
import {useMutation} from "@tanstack/react-query";
import {useForm} from "react-hook-form";
import {useParams} from "react-router-dom";
import * as apiHotel from "../../api/api-hotel";
import spinner from "../../assets/svg/spinner.svg";

type TProps = {
	currentUser: TUser;
	paymentIntent: TPaymentIntentResponse;
};

export type BookingFormData = {
	firstName: string;
	lastName: string;
	email: string;
	adultCount: number;
	childCount: number;
	checkIn: string;
	checkOut: string;
	hotelId: string;
	paymentIntentId: string;
	totalCost: number;
};

function BookingForm({currentUser, paymentIntent}: TProps) {
	const stripe = useStripe();
	const element = useElements();
	const search = useSearchContext();
	const {hotelId} = useParams();
	const {showToast} = useAppContext();

	const {mutate: bookRoom, isPending} = useMutation({
		mutationFn: apiHotel.createRoomBooking,
		onSuccess: () => {
			showToast({message: "Booking Successful", type: "SUCCESS"});
		},
		onError: (error) => {
			showToast({message: (error as Error).message, type: "ERROR"});
		},
	});
	const {register, handleSubmit} = useForm<BookingFormData>({
		defaultValues: {
			firstName: currentUser.firstName,
			lastName: currentUser.lastName,
			email: currentUser.email,
			adultCount: search.adultCount,
			childCount: search.childCount,
			checkIn: search.checkIn.toISOString(),
			checkOut: search.checkOut.toISOString(),
			hotelId: hotelId,
			paymentIntentId: paymentIntent.paymentIntentId,
			totalCost: paymentIntent.totalCost,
		},
	});

	const onSubmit = async (formData: BookingFormData) => {
		if (!stripe || !element) {
			return;
		}
		const result = await stripe?.confirmCardPayment(
			paymentIntent.clientSecret,
			{
				payment_method: {
					card: element.getElement(CardElement) as StripeCardElement,
				},
			},
		);

		if (result.paymentIntent?.status === "succeeded") {
			bookRoom({...formData, paymentIntentId: result.paymentIntent.id});
		}
	};

	return (
		<form
			onSubmit={handleSubmit(onSubmit)}
			className='grid grid-cols-1 gap-4 rounded-sm border border-border p-4 '>
			<span className='text-2xl font-bold'>Confirm Your Details</span>
			<div className='grid grid-cols-2 gap-4'>
				<Label className='text-sm font-bold flex flex-col gap-1 items-start flex-1'>
					First Name
					<Input
						type='text'
						readOnly
						disabled
						{...register("firstName")}
					/>
				</Label>
				<Label className='text-sm font-bold flex flex-col gap-1 items-start flex-1'>
					Last Name
					<Input
						type='text'
						readOnly
						disabled
						{...register("lastName")}
					/>
				</Label>
				<Label className='text-sm font-bold flex flex-col gap-1 items-start flex-1'>
					Email
					<Input
						type='text'
						readOnly
						disabled
						{...register("email")}
					/>
				</Label>
			</div>
			<div className='space-y-2'>
				<h2 className='text-xl font-semibold'>Your Price Summery</h2>
				<div className='bg-success/20 p-4 rounded-sm'>
					<div className='font-semibold text-lg'>
						Total Cost: €{paymentIntent.totalCost.toFixed(2)}
					</div>
					<div className='text-sm'>Includes taxes and charges</div>
				</div>
			</div>

			<div className='space-y-2'>
				<h3 className='text-xl font-semibold'>Payment Details</h3>
				<CardElement
					id='payment-element'
					className='border rounded-sm p-2 text-sm'
				/>
			</div>
			<div className='flex justify-end'>
				<Button
					disabled={isPending}
					type='submit'>
					{isPending && (
						<img
							src={spinner}
							alt='spinner'
							className='w-4 h-4 mr-2'
						/>
					)}
					Confirm Booking
				</Button>
			</div>
		</form>
	);
}

export default BookingForm;
