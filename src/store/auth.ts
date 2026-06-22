import { defineStore } from "pinia";
import { api } from "@/lib/axios";
import type { IUser } from "@/types";
import { useRouter } from "vue-router";

let sessionPromise: Promise<IUser | null> | null = null;

function getCookie(name: string) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return parts.pop()?.split(";").shift();
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function pickUserPayload(payload: unknown): Record<string, unknown> {
  if (!isRecord(payload)) return {};

  const data = payload.data;
  const value = payload.value;
  const candidates = [
    payload,
    data,
    isRecord(data) ? data.data : null,
    isRecord(data) ? data.user : null,
    isRecord(value) ? value.data : null,
  ];

  const user = candidates.find(
    (candidate) =>
      isRecord(candidate) &&
      ("id" in candidate || "email" in candidate || "full_name" in candidate),
  );

  return isRecord(user) ? user : {};
}

function normalizeUser(payload: unknown): IUser {
  const user = pickUserPayload(payload);
  const firstName = user.first_name;
  const lastName = user.last_name;
  const fullName =
    user.full_name ??
    [firstName, lastName].filter((name) => typeof name === "string").join(" ");

  return {
    id: (user.id ?? "") as string | number,
    email: (user.email ?? "") as string,
    full_name: (fullName || "") as string,
    profilePicture: (user.profilePicture ?? user.profile_picture ?? "") as
      | string
      | undefined,
    status: (user.status ?? "") as string,
  };
}

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null as IUser | null,
    accessToken: null as string | null,
    isAuthenticated: false,
    isLoading: false,
  }),
  actions: {
    login({ token, user }: { token: string; user: IUser }) {
      this.accessToken = token;
      this.user = user;
      this.isAuthenticated = true;
    },
    setCurrentUser(user: IUser | null) {
      this.user = user;
      this.isAuthenticated = Boolean(this.accessToken && user);
    },
    async refreshAccessToken() {
      const res = await api.post(
        "/auth/refresh",
        {},
        {
          withCredentials: true,
          headers: {
            "X-CSRF-TOKEN": getCookie("csrf_refresh_token"),
          },
        },
      );
      this.accessToken = res?.data?.data?.access_token;
      this.isAuthenticated = true;
      return this.accessToken;
    },
    async loadCurrentUser() {
      const res = await api.get("/users/me");
      const user = normalizeUser(res.data);
      this.setCurrentUser(user);
      return user;
    },
    async ensureSession() {
      if (this.accessToken && this.user) {
        this.isAuthenticated = true;
        return this.user;
      }

      if (sessionPromise) return sessionPromise;

      sessionPromise = (async () => {
        this.isLoading = true;
        try {
          if (!this.accessToken) {
            await this.refreshAccessToken();
          }

          if (!this.user) {
            await this.loadCurrentUser();
          }

          this.isAuthenticated = Boolean(this.accessToken && this.user);
          return this.user;
        } catch (error) {
          this.logoutLocal();
          throw error;
        } finally {
          this.isLoading = false;
          sessionPromise = null;
        }
      })();

      return sessionPromise;
    },
    async restoreSession() {
      return this.ensureSession();
    },
    logoutLocal() {
      this.user = null;
      this.accessToken = null;
      this.isAuthenticated = false;
      this.isLoading = false;
    },
  },
});
