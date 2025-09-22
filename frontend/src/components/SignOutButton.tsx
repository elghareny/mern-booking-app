/** @format */

import {useAppContext} from "@/context/AppContext";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {useState} from "react";
import {useNavigate} from "react-router-dom";
import * as apiClient from "../api/api-client";
import {Button} from "./ui/button";

const SignOutButton = () => {
	const navigate = useNavigate();
	const [loading, setLoading] = useState(false);
	const queryClient = useQueryClient();
	const {showToast} = useAppContext();
	const mutation = useMutation({
		mutationFn: () => apiClient.signOut(),
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: ["validateToken"],
			});
			showToast({message: "Signout successful!", type: "SUCCESS"});
			setLoading(false);
			navigate("/");
		},
		onError: (error: Error) => {
			showToast({message: "Signout failed: " + error.message, type: "ERROR"});
			setLoading(false);
		},
	});
	const onClick = () => {
		setLoading(true);
		mutation.mutate();
	};
	return (
		<Button
			disabled={loading}
			onClick={onClick}>
			Sign out
		</Button>
	);
};

export default SignOutButton;
