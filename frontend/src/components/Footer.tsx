/** @format */

const Footer = () => {
	return (
		<div className='border-t border-primary py-3'>
			<div className='container mx-auto flex justify-between items-center'>
				<span className='text-2xl text-light font-bold tracking-tight'>
					MernHolidays.com
				</span>
				<span className='text-light'>
					© 2025 MernHolidays. All rights reserved.
				</span>
				<span className='text-light font-bold tracking-tight flex gap-4'>
					<p className='cursor-pointer'>Privacy Policy</p>
					<p className='cursor-pointer'>Terms of Service</p>
				</span>
			</div>
		</div>
	);
};

export default Footer;
