<template>
  <div>
    <NuxtLayout name="auth">
      <div class="card p-6">
        <h2 class="text-xl font-bold text-white mb-1">Entrar</h2>
        <p class="text-surface-400 text-sm mb-6">Acesse a sua conta para continuar</p>

        <div v-if="error" class="mb-4 p-3 rounded-lg bg-danger/10 border border-danger/30 text-danger text-sm">{{ error }}</div>

        <form @submit.prevent="handleLogin" class="space-y-4">
          <div>
            <label class="input-label">Email</label>
            <input v-model="form.email" type="email" class="input" placeholder="joao@email.com" required />
          </div>
          <div>
            <label class="input-label">Palavra-passe</label>
            <input v-model="form.password" type="password" class="input" placeholder="••••••••" required />
          </div>
          <button type="submit" class="btn-accent w-full btn-lg" :disabled="loading">
            <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" /><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
            {{ loading ? "Entrando..." : "Entrar" }}
          </button>
        </form>

        <p class="text-center text-sm text-surface-400 mt-6">
          Não tem conta?
          <NuxtLink to="/auth/register" class="text-primary-400 font-semibold hover:text-primary-300">Registar-se</NuxtLink>
        </p>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false });

const api = useApi();
const authStore = useAuthStore();

const form = reactive({ email: "", password: "" });
const loading = ref(false);
const error = ref("");

const handleLogin = async () => {
  loading.value = true;
  error.value = "";
  try {
    const res = await api.post("/auth/login", form);
    authStore.setAuth(res.access_token, res.user);
    navigateTo("/dashboard");
  } catch (e: any) {
    error.value = e.message || "Credenciais inválidas";
  } finally {
    loading.value = false;
  }
};
</script>
