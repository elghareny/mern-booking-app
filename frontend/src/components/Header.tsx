/** @format */

import {useAppContext} from "@/context/AppContext";
import {Link} from "react-router-dom";
import SignOutButton from "./SignOutButton";
import {Button} from "./ui/button";
const Header = () => {
	const {isLoggedIn} = useAppContext();
	return (
		<div className='fixed left-0 top-0 border-b py-2 w-screen backdrop-blur-md bg-background/60 z-50 h-16 flex items-center'>
			<div className='container mx-auto flex justify-between'>
				<span className='text-2xl text-light font-bold tracking-tight'>
					<Link to={"/"}>MernHolidays.com</Link>
				</span>
				<span className='flex space-x-2'>
					{isLoggedIn ? (
						<div className='flex space-x-2 md:space-x-4 justify-between items-center'>
							<Link
								className='hidden md:block text-sm font-bold px-4 py-2 rounded-sm hover:bg-accent hover:text-accent-foreground'
								to={"/my-bookings"}>
								My Bookings
							</Link>
							<Link
								className='hidden md:block text-sm font-bold px-4 py-2 rounded-sm hover:bg-accent hover:text-accent-foreground'
								to={"/my-hotels"}>
								My Hotels
							</Link>
							<SignOutButton />
						</div>
					) : (
						<Button className='p-0 py-0'>
							<Link
								className='px-4 py-2 rounded-sm'
								to={"/sign-in"}>
								Login
							</Link>
						</Button>
					)}
				</span>
			</div>
		</div>
	);
};

export default Header;
