/** @format */

import {hotelFacilities} from "../config/hotel-options-config";
import {Label} from "./ui/label";

type Props = {
	selectedFacilities: string[];
	onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

const FacilitiesFilter = ({selectedFacilities, onChange}: Props) => {
	return (
		<div className='border-b border-border px-4 py-4 flex flex-col  gap-2'>
			<h4 className='font-semibold mb-2'>Facilities</h4>
			{hotelFacilities.map((facility) => (
				<Label
					key={facility}
					htmlFor={facility}>
					<input
						type='checkbox'
						id={facility}
						name={facility}
						value={facility}
						checked={selectedFacilities.includes(facility)}
						onChange={onChange}
						className='rounded-sm mr-2'
					/>
					<span>{facility}</span>
				</Label>
			))}
		</div>
	);
};

export default FacilitiesFilter;
