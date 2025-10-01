/** @format */

import type React from "react";
import {Label} from "./ui/label";

type Props = {
	selectedStars: string[];
	onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};
function StarRatingFilter({selectedStars, onChange}: Props) {
	return (
		<div className='border-b border-border px-4 py-4 flex flex-col  gap-2'>
			<h4 className='font-semibold mb-2'>Property Rating</h4>
			{Array.from({length: 5}).map((_, star) => (
				<Label
					key={star}
					htmlFor={`star-${star}`}>
					<input
						type='checkbox'
						id={`star-${star}`}
						name={`star-${star}`}
						value={`${star + 1}`}
						checked={selectedStars.includes(`${star + 1}`)}
						onChange={onChange}
						className='rounded-sm mr-2'
					/>
					<span>{star + 1} Stars</span>
				</Label>
			))}
		</div>
	);
}

export default StarRatingFilter;
