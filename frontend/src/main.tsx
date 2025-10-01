/** @format */

import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {Toaster} from "sonner";
import App from "./App.tsx";
import {AppContextProvider} from "./context/AppContext.tsx";
import {SearchContextProvider} from "./context/SearchContext.tsx";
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
				<SearchContextProvider>
					<App />
				</SearchContextProvider>
			</AppContextProvider>
		</QueryClientProvider>
	</StrictMode>,
);
