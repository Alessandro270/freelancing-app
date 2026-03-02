export default defineNuxtRouteMiddleware((to) => {
  const authStore = useAuthStore();
  authStore.hydrate();

  const publicRoutes = ["/auth/login", "/auth/register", "/"];
  if (!authStore.isAuthenticated && !publicRoutes.includes(to.path)) {
    return navigateTo("/auth/login");
  }

  if (authStore.isAuthenticated && to.path.startsWith("/auth/")) {
    return navigateTo("/dashboard");
  }
});
