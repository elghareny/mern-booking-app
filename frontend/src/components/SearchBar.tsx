/** @format */

import {useSearchContext} from "@/context/SearchContext";
import {useState, type FormEvent} from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {MdTravelExplore} from "react-icons/md";
import {useNavigate} from "react-router-dom";
import {Button} from "./ui/button";
import {Input} from "./ui/input";
import {Label} from "./ui/label";

const SearchBar = () => {
	const search = useSearchContext();
	const navigate = useNavigate();
	const [destination, setDestination] = useState<string>(search.destination);
	const [checkIn, setCheckIn] = useState<Date>(search.checkIn);
	const [checkOut, setCheckOut] = useState<Date>(search.checkOut);
	const [adultCount, setAdultCount] = useState<number>(search.adultCount);
	const [childCount, setChildCount] = useState<number>(search.childCount);
	const handelSubmit = (event: FormEvent) => {
		event.preventDefault();
		search.saveSearchValues(
			destination,
			checkIn,
			checkOut,
			adultCount,
			childCount,
		);
		navigate("/search");
	};

	const minDate = new Date();
	const maxDate = new Date();
	maxDate.setFullYear(maxDate.getFullYear() + 1);
	return (
		<form
			onSubmit={handelSubmit}
			className='p-2 bg-accent rounded-sm shadow-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5 items-center gap-3'>
			<div className='flex items-center flex-1 bg-white p-2 rounded-sm '>
				<MdTravelExplore
					size={25}
					className='mr-2'
				/>
				<Input
					placeholder='Where are you going?'
					type='text'
					value={destination}
					onChange={(e) => setDestination(e.target.value)}
				/>
			</div>
			<div className='flex bg-white p-2 gap-2 rounded-sm'>
				<Label>
					Adults:
					<Input
						type='number'
						value={adultCount}
						onChange={(e) => setAdultCount(parseInt(e.target.value))}
						className=''
						min={1}
						max={20}
					/>
				</Label>
				<Label>
					Children:
					<Input
						type='number'
						value={childCount}
						onChange={(e) => setChildCount(parseInt(e.target.value))}
						className=''
						min={0}
						max={20}
					/>
				</Label>
			</div>
			<div>
				<DatePicker
					selected={checkIn}
					onChange={(date) => setCheckIn(date as Date)}
					selectsStart
					startDate={checkIn}
					endDate={checkOut}
					minDate={minDate}
					maxDate={maxDate}
					placeholderText='Check-in Date'
					className='min-w-full p-2 focus:outline-none bg-white rounded-sm text-center'
					wrapperClassName='min-w-full'
				/>
			</div>
			<div>
				<DatePicker
					selected={checkOut}
					onChange={(date) => setCheckOut(date as Date)}
					selectsEnd
					startDate={checkIn}
					endDate={checkOut}
					minDate={minDate}
					maxDate={maxDate}
					placeholderText='Check-in Date'
					className='min-w-full p-2 focus:outline-none bg-white rounded-sm text-center'
					wrapperClassName='min-w-full'
				/>
			</div>
			<div className='flex gap-1'>
				<Button
					type='submit'
					className='px-8 flex-1'>
					Search
				</Button>
				<Button
					variant={"destructive"}
					className='flex-1'>
					Clear
				</Button>
			</div>
		</form>
	);
};

export default SearchBar;
