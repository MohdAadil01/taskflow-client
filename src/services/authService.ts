import LoginPage from "../pages/LoginPage";
import apiService from "./apiService";

const REGISTER_PATH = import.meta.env.VITE_REGISTER_PATH;
const LOGIN_PATH = import.meta.env.VITE_LOGIN_PATH;

export const registerUser = async (userData: {
  name: string;
  email: string;
  password: string;
}) => {
  const response = await apiService.post(REGISTER_PATH, userData);
  return response.data;
};

export const loginUser = async (userData: {
  email: string;
  password: string;
}) => {
  const response = await apiService.post(LOGIN_PATH, userData);
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await apiService.get("/users/me");
  return response?.data;
};
