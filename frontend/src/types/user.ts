/** @format */

export type TUser = {
	_id: string;
	email: string;
	password: string;
	firstName: string;
	lastName: string;
	createdAt: Date;
	updatedAt: Date;
};

export type TRegisterFormData = {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
	confirmPassword: string;
};

export type TSigninFormData = {
	email: string;
	password: string;
};
