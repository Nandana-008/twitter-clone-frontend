import api from "@/lib/api";
import { type LoginSchema } from "@/schemas/loginSchema";
import { type LoginResponse } from "@/types/auth";

export const loginUser = async (data: LoginSchema) => {
  const response = await api.post<LoginResponse>("/auth/login", data);
  return response.data;
};
