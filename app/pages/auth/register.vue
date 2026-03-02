<template>
  <div>
    <NuxtLayout name="auth">
      <div class="card p-6">
        <h2 class="text-xl font-bold text-white mb-1">Criar Conta</h2>
        <p class="text-surface-400 text-sm mb-6">
          Junte-se à plataforma de freelancing de Angola
        </p>

        <div
          v-if="error"
          class="mb-4 p-3 rounded-lg bg-danger/10 border border-danger/30 text-danger text-sm"
        >
          {{ error }}
        </div>

        <form @submit.prevent="handleRegister" class="space-y-4">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="input-label">Nome</label>
              <input
                v-model="form.firstname"
                type="text"
                class="input"
                placeholder="João"
                required
              />
            </div>
            <div>
              <label class="input-label">Apelido</label>
              <input
                v-model="form.lastname"
                type="text"
                class="input"
                placeholder="Silva"
                required
              />
            </div>
          </div>
          <div>
            <label class="input-label">Email</label>
            <input
              v-model="form.email"
              type="email"
              class="input"
              placeholder="joao@email.com"
              required
            />
          </div>
          <div>
            <label class="input-label">Telefone</label>
            <input
              v-model="form.phone"
              type="text"
              class="input"
              placeholder="+244 923 456 789"
            />
          </div>
          <div>
            <label class="input-label">Palavra-passe</label>
            <input
              v-model="form.password"
              type="password"
              class="input"
              placeholder="••••••••"
              required
            />
          </div>
          <div>
            <label class="input-label">Tipo de Conta</label>
            <select v-model="form.role" class="select" required>
              <option value="freelancer">Freelancer</option>
              <option value="client">Cliente</option>
            </select>
          </div>
          <button
            type="submit"
            class="btn-accent w-full btn-lg"
            :disabled="loading"
          >
            <svg
              v-if="loading"
              class="w-4 h-4 animate-spin"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              />
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            {{ loading ? "Criando conta..." : "Criar Conta" }}
          </button>
        </form>

        <p class="text-center text-sm text-surface-400 mt-6">
          Já tem conta?
          <NuxtLink
            to="/auth/login"
            class="text-primary-400 font-semibold hover:text-primary-300"
            >Entrar</NuxtLink
          >
        </p>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false });

const api = useApi();
const authStore = useAuthStore();

const form = reactive({
  firstname: "",
  lastname: "",
  email: "",
  phone: "",
  password: "",
  role: "freelancer" as "freelancer" | "client",
});
const loading = ref(false);
const error = ref("");

const handleRegister = async () => {
  loading.value = true;
  error.value = "";
  try {
    const res = await api.post("/auth/signup", form);
    // Auto-login after registration
    // const loginRes = await api.post("/auth/login", {
    //   email: form.email,
    //   password: form.password,
    // });
    console.log(res);

    authStore.setAuth(res.access_token, res.user);
    navigateTo("/dashboard");
  } catch (e: any) {
    error.value = e.message || "Erro ao criar conta";
  } finally {
    loading.value = false;
  }
};
</script>
