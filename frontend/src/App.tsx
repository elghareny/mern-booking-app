/** @format */

import {Route, BrowserRouter as Router, Routes} from "react-router-dom";
import "./App.css";
import Layout from "./layouts/Layout";
import Register from "./pages/Register";
import Signin from "./pages/Signin";

function App() {
	return (
		<Router>
			<Routes>
				<Route
					path='/'
					element={
						<Layout>
							<h1>Home Page</h1>
						</Layout>
					}
				/>
				<Route
					path='/register'
					element={
						<Layout>
							<Register />
						</Layout>
					}
				/>
				<Route
					path='/sign-in'
					element={
						<Layout>
							<Signin />
						</Layout>
					}
				/>
			</Routes>
		</Router>
	);
}

export default App;
