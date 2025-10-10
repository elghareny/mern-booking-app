/** @format */

import type {TRegisterFormData, TSigninFormData, TUser} from "@/types/user";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

export const fetchCurrentUser = async (): Promise<TUser> => {
	const response = await fetch(`${API_BASE_URL}/api/users/me`, {
		credentials: "include",
	});
	if (!response.ok) {
		throw new Error("Failed to fetch current user");
	}
	return response.json();
};

export const SignIn = async (formData: TSigninFormData) => {
	const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
		method: "POST",
		credentials: "include",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(formData),
	});

	const body = await response.json();
	if (!response.ok) {
		throw new Error(body.message);
	}
	return body;
};
export const register = async (formData: TRegisterFormData) => {
	const response = await fetch(`${API_BASE_URL}/api/users/register`, {
		method: "POST",
		credentials: "include",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(formData),
	});
	const body = await response.json();
	if (!response.ok) {
		throw new Error(body.message);
	}
	return body;
};

export const signOut = async () => {
	const response = await fetch(`${API_BASE_URL}/api/auth/logout`, {
		method: "POST",
		credentials: "include",
		headers: {
			"Content-Type": "application/json",
		},
	});
	if (!response.ok) {
		throw new Error("Logout failed");
	}
	return response.json();
};

export const validateToken = async () => {
	const response = await fetch(`${API_BASE_URL}/api/auth/validate-token`, {
		credentials: "include",
	});
	if (!response.ok) {
		throw new Error("Token is not valid , authorization denied");
	}
	return response.json();
};
