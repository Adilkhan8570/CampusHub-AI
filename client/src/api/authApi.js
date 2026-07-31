import axiosInstance from "./axiosInstance.js";

export const registerApi = (payload) => axiosInstance.post("/auth/register", payload);
export const loginApi = (payload) => axiosInstance.post("/auth/login", payload);
export const logoutApi = () => axiosInstance.post("/auth/logout");
export const getCurrentUserApi = () => axiosInstance.get("/auth/me");
export const forgotPasswordApi = (payload) => axiosInstance.post("/auth/forgot-password", payload);
export const resetPasswordApi = (payload) => axiosInstance.post("/auth/reset-password", payload);
