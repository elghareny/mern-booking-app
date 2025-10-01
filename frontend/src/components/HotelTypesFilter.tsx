/** @format */

import {hotelTypes} from "../config/hotel-options-config";
import {Label} from "./ui/label";

type Props = {
	selectedHotelTypes: string[];
	onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

const HotelTypesFilter = ({selectedHotelTypes, onChange}: Props) => {
	return (
		<div className='border-b border-border px-4 py-4 flex flex-col  gap-2'>
			<h4 className='font-semibold mb-2'>Hotel Type</h4>
			{hotelTypes.map((hotelType) => (
				<Label
					key={hotelType}
					htmlFor={hotelType}>
					<input
						type='checkbox'
						id={hotelType}
						name={hotelType}
						value={hotelType}
						checked={selectedHotelTypes.includes(hotelType)}
						onChange={onChange}
						className='rounded-sm mr-2'
					/>
					<span>{hotelType}</span>
				</Label>
			))}
		</div>
	);
};

export default HotelTypesFilter;
