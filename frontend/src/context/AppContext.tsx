/** @format */

import Toast from "@/components/Toast";
import {loadStripe, type Stripe} from "@stripe/stripe-js";
import {useQuery} from "@tanstack/react-query";
import {createContext, useContext, useState} from "react";
import * as apiClient from "../api/api-client";

const STRIPE_PUB_KEY = import.meta.env.VITE_STRIPE_PUB_KEY || "";
export type TToastMessage = {
	message: string;
	type: "SUCCESS" | "ERROR";
};

export type TAppContext = {
	showToast: (toastMessage: TToastMessage) => void;
	isLoggedIn: boolean;
	stripePromise: Promise<Stripe | null>;
};

const AppContext = createContext<TAppContext | undefined>(undefined);

const stripePromise = loadStripe(STRIPE_PUB_KEY);

export const AppContextProvider = ({children}: {children: React.ReactNode}) => {
	const [toast, setToast] = useState<TToastMessage | undefined>(undefined);

	const {isError} = useQuery({
		queryKey: ["validateToken"],
		queryFn: apiClient.validateToken,
		retry: false,
	});

	return (
		<AppContext.Provider
			value={{
				showToast: (toastMessage) => {
					setToast(toastMessage);
				},
				isLoggedIn: !isError,
				stripePromise,
			}}>
			{toast && (
				<Toast
					message={toast.message}
					type={toast.type}
					onClose={() => setToast(undefined)}
				/>
			)}
			{children}
		</AppContext.Provider>
	);
};

export const useAppContext = () => {
	const context = useContext(AppContext);
	return context as TAppContext;
};
