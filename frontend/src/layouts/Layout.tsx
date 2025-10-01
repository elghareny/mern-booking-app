/** @format */

import SearchBar from "@/components/SearchBar";
import Footer from "../components/Footer";
import Header from "../components/Header";
// import Hero from "../components/Hero";

const Layout = ({children}: {children: React.ReactNode}) => {
	return (
		<div className='flex flex-col min-h-screen w-full'>
			<Header />
			{/* <Hero /> */}
			<div className='container mx-auto mt-[75px]'>
				<SearchBar />
			</div>
			<main className='container mx-auto py-5 flex-1 mt-16'>{children}</main>
			<Footer />
		</div>
	);
};

export default Layout;
