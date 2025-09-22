/** @format */

import Toast from "@/components/Toast";
import {useQuery} from "@tanstack/react-query";
import {createContext, useContext, useState} from "react";
import * as apiClient from "../api/api-client";

export type TToastMessage = {
	message: string;
	type: "SUCCESS" | "ERROR";
};

export type TAppContext = {
	showToast: (toastMessage: TToastMessage) => void;
	isLoggedIn: boolean;
};

const AppContext = createContext<TAppContext | undefined>(undefined);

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
