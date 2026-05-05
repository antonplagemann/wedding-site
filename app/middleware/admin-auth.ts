import { useAdminStore } from "~/stores/admin";

export default defineNuxtRouteMiddleware(async () => {
  const adminStore = useAdminStore();

  // Check if already authenticated in the store
  if (!adminStore.isAuthenticated) {
    // Try to verify authentication via API
    await adminStore.checkAuth();

    if (!adminStore.isAuthenticated) {
      return navigateTo("/admin/login");
    }
  }
});
