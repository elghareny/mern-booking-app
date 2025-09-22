/** @format */

import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {Toaster} from "sonner";
import App from "./App.tsx";
import {AppContextProvider} from "./context/AppContext.tsx";
import "./index.css";

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			retry: 0,
		},
	},
});

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<QueryClientProvider client={queryClient}>
			<AppContextProvider>
				<Toaster />
				<App />
			</AppContextProvider>
		</QueryClientProvider>
	</StrictMode>,
);
