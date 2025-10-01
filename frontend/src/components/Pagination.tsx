/** @format */

export type TPagination = {
	page: number;
	pages: number;
	onPageChange: (page: number) => void;
};
const Pagination = ({page, pages, onPageChange}: TPagination) => {
	const pageNumber = [];
	for (let i = 1; i <= pages; i++) {
		pageNumber.push(i);
	}
	return (
		<div className='flex justify-center'>
			<ul className='flex border border-border '>
				{pageNumber.map((number) => (
					<li
						key={number}
						className={`cursor-pointer border-r border-border ${
							page === number ? "bg-primary text-white" : ""
						}`}>
						<button
							onClick={() => onPageChange(number)}
							className='flex items-center justify-center cursor-pointer px-3 py-2'>
							{number}
						</button>
					</li>
				))}
			</ul>
		</div>
	);
};

export default Pagination;
