import apiClient from "../apiClient";

export interface SignInReq {
	username: string;
	password: string;
}

export interface ManagedUser {
	id: string;
	fullName: string;
	username: string;
	telegramUsername: string;
	isAdmin: boolean;
}

export interface SignInRes {
	accessToken: string;
	refreshToken: string;
	user: ManagedUser;
}

export enum UserApi {
	SignIn = "/auth/signin",
	Logout = "/auth/logout",
	User = "/user",
}

export interface CreateUserReq {
	fullName: string;
	username: string;
	password: string;
	telegramUsername: string;
	isAdmin: boolean;
}

const signin = (data: SignInReq) => apiClient.post<SignInRes>({ url: UserApi.SignIn, data });
const logout = () => apiClient.get({ url: UserApi.Logout });
const getUsers = () => apiClient.get<ManagedUser[]>({ url: UserApi.User });
const createUser = (data: CreateUserReq) => apiClient.post<ManagedUser>({ url: UserApi.User, data });
const setAdmin = (id: string, isAdmin: boolean) =>
	apiClient.put<ManagedUser>({ url: `${UserApi.User}/${id}/admin`, data: { isAdmin } });

export default {
	signin,
	logout,
	getUsers,
	createUser,
	setAdmin,
};
