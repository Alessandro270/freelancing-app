import { defineStore } from "pinia";

interface User {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  phone?: string;
  role: "client" | "freelancer" | "admin";
}

interface AuthState {
  token: string | null;
  user: User | null;
}

export const useAuthStore = defineStore("auth", {
  state: (): AuthState => ({
    token: null,
    user: null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    isFreelancer: (state) => state.user?.role === "freelancer",
    isClient: (state) => state.user?.role === "client",
    isAdmin: (state) => state.user?.role === "admin",
    fullName: (state) =>
      state.user ? `${state.user.firstname} ${state.user.lastname}` : "",
    initials: (state) => {
      if (!state.user) return "?";
      return `${state.user.firstname[0]}${state.user.lastname[0]}`.toUpperCase();
    },
  },

  actions: {
    hydrate() {
      if (import.meta.client) {
        const token = localStorage.getItem("auth_token");
        const user = localStorage.getItem("auth_user");
        if (token) this.token = token;
        if (user) this.user = JSON.parse(user);
      }
    },

    setAuth(token: string, user: User) {
      this.token = token;
      this.user = user;
      if (import.meta.client) {
        localStorage.setItem("auth_token", token);
        localStorage.setItem("auth_user", JSON.stringify(user));
      }
    },

    logout() {
      this.token = null;
      this.user = null;
      if (import.meta.client) {
        localStorage.removeItem("auth_token");
        localStorage.removeItem("auth_user");
      }
      navigateTo("/auth/login");
    },
  },
});
