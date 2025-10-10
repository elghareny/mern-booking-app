/** @format */

import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {useAppContext} from "@/context/AppContext";
import {useSearchContext} from "@/context/SearchContext";
import DatePicker from "react-datepicker";
import {useForm} from "react-hook-form";
import {useNavigate} from "react-router-dom";

type Props = {
	hotelId: string;
	pricePerNight: number;
};

type TGuestInfoForm = {
	checkIn: Date;
	checkOut: Date;
	adultCount: number;
	childCount: number;
};
function GuestInfoForm({hotelId, pricePerNight}: Props) {
	const navigate = useNavigate();
	const {isLoggedIn} = useAppContext();
	const search = useSearchContext();
	const {
		register,
		watch,
		handleSubmit,
		setValue,
		formState: {errors},
	} = useForm<TGuestInfoForm>({
		defaultValues: {
			checkIn: search.checkIn,
			checkOut: search.checkOut,
			adultCount: search.adultCount,
			childCount: search.childCount,
		},
	});

	const checkIn = watch("checkIn");
	const checkOut = watch("checkOut");
	const minDate = new Date();
	const maxDate = new Date();
	maxDate.setFullYear(maxDate.getFullYear() + 1);

	const onSignInClick = (data: TGuestInfoForm) => {
		search.saveSearchValues(
			"",
			data.checkIn,
			data.checkOut,
			data.adultCount,
			data.childCount,
		);
		navigate(`/sign-in`, {
			state: {from: {pathname: `/detail/${hotelId}`}},
		});
	};
	const onSubmit = (data: TGuestInfoForm) => {
		search.saveSearchValues(
			"",
			data.checkIn,
			data.checkOut,
			data.adultCount,
			data.childCount,
		);
		navigate(`/hotel/${hotelId}/booking`);
	};
	return (
		<div className='flex flex-col p-4 gap-4 border border-border rounded-sm'>
			<h3 className='font-bold'>€{pricePerNight}</h3>
			<form
				onSubmit={
					isLoggedIn ? handleSubmit(onSubmit) : handleSubmit(onSignInClick)
				}>
				<div className='grid grid-cols-1 gap-4 items-center'>
					<div>
						<DatePicker
							selected={checkIn}
							onChange={(date) => setValue("checkIn", date as Date)}
							selectsStart
							startDate={checkIn}
							endDate={checkOut}
							minDate={minDate}
							maxDate={maxDate}
							placeholderText='Check-in Date'
							className='min-w-full p-2 focus:outline-none bg-white rounded-sm text-center border border-border'
							wrapperClassName='min-w-full'
						/>
					</div>
					<div>
						<DatePicker
							selected={checkOut}
							onChange={(date) => setValue("checkOut", date as Date)}
							selectsEnd
							startDate={checkIn}
							endDate={checkOut}
							minDate={minDate}
							maxDate={maxDate}
							placeholderText='Check-out Date'
							className='min-w-full p-2 focus:outline-none bg-white rounded-sm text-center border border-border'
							wrapperClassName='min-w-full'
						/>
					</div>
					<div>
						<div className='flex bg-white p-2 gap-2 rounded-sm'>
							<Label>
								Adults:
								<Input
									type='number'
									{...register("adultCount", {
										valueAsNumber: true,
										required: "Adult count is required",
										min: {
											value: 1,
											message: "Adult count must be between 1 and 20",
										},
										max: {
											value: 20,
											message: "Adult count must be between 1 and 20",
										},
									})}
									min={1}
									max={20}
								/>
							</Label>
							<Label>
								Children:
								<Input
									type='number'
									{...register("childCount", {
										valueAsNumber: true,
										required: "Child count is required",
										min: {
											value: 0,
											message: "Child count must be between 0 and 20",
										},
										max: {
											value: 20,
											message: "Child count must be between 0 and 20",
										},
									})}
									min={0}
									max={20}
								/>
							</Label>
						</div>
						{errors.adultCount && (
							<span className='text-sm text-destructive'>
								{errors.adultCount.message}
							</span>
						)}
						{errors.childCount && (
							<span className='text-sm text-destructive'>
								{errors.childCount.message}
							</span>
						)}
					</div>
					{isLoggedIn ? (
						<Button type='submit'>Book Now</Button>
					) : (
						<Button type='submit'>Sign in to book</Button>
					)}
				</div>
			</form>
		</div>
	);
}

export default GuestInfoForm;
