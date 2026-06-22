import { api } from "@/lib/axios";
import type { ILogin, ISignup } from "@/types";
import { useMutation } from "@tanstack/vue-query";
import { toast } from "vue-sonner";

export const useLogin = () => {
  return useMutation({
    mutationFn: async (data: ILogin) => {
      return api.post("/auth/login", data);
    },
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Login successful");
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Login failed");
    },
  });
};
export const useLogout = () => {
  return useMutation({
    mutationFn: async () => {
      return api.get("/auth/logout");
    },
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Logout successful");
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Logout failed");
    },
  });
};
export const useSignup = () => {
  return useMutation({
    mutationFn: async (data: ISignup) => {
      return api.post("/auth/register", data);
    },
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Signup successful");
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Signup failed");
    },
  });
};
export const useVerifyEmail = () => {
  return useMutation({
    mutationFn: async ({ token }: { token: string }) => {
      return api.get(`/auth/verify/${token}`);
    },
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Email verification successful");
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Email verification failed");
    },
  });
};
