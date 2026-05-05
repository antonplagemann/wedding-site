import { defineStore } from "pinia";

export const useAdminStore = defineStore("admin", () => {
  const isAuthenticated = ref(false);

  const login = async () => {
    isAuthenticated.value = true;
  };

  const logout = async () => {
    isAuthenticated.value = false;
    try {
      await $fetch("/api/admin/logout", { method: "POST" });
    } catch {
      // Ignore errors during logout
    }
  };

  const checkAuth = async () => {
    try {
      await $fetch("/api/admin/stats");
      isAuthenticated.value = true;
    } catch {
      isAuthenticated.value = false;
    }
  };

  return {
    isAuthenticated,
    login,
    logout,
    checkAuth,
  };
});
