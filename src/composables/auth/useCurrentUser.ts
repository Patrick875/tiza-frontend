import { useAuthStore } from "@/store/auth";
import { storeToRefs } from "pinia";

export function useCurrentUser() {
  const authStore = useAuthStore();
  const { user, isAuthenticated, isLoading } = storeToRefs(authStore);

  return {
    user,
    isAuthenticated,
    isLoading,
    ensureSession: () => authStore.ensureSession(),
    logoutLocal: () => authStore.logoutLocal(),
  };
}
