<template>
  <div class="max-w-2xl mx-auto space-y-6">
    <div>
      <h1 class="page-title">Publicar Projecto</h1>
      <p class="page-subtitle">Descreva o que precisa e encontre o freelancer ideal</p>
    </div>

    <div v-if="error" class="p-3 rounded-lg bg-danger/10 border border-danger/30 text-danger text-sm">{{ error }}</div>
    <div v-if="success" class="p-3 rounded-lg bg-success/10 border border-success/30 text-success text-sm">Projecto criado com sucesso! Redirecionando...</div>

    <form @submit.prevent="handleSubmit" class="card p-6 space-y-5">
      <div>
        <label class="input-label">Título *</label>
        <input v-model="form.title" type="text" class="input" placeholder="Ex: Website para restaurante" required />
      </div>
      <div>
        <label class="input-label">Descrição *</label>
        <textarea v-model="form.description" class="textarea" rows="4" placeholder="Descreva detalhadamente o que precisa..." required />
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="input-label">Orçamento (AOA) *</label>
          <input v-model.number="form.budget" type="number" class="input" placeholder="150000" required />
        </div>
        <div>
          <label class="input-label">Prazo</label>
          <input v-model="form.deadline" type="date" class="input" />
        </div>
      </div>
      <div>
        <label class="input-label">Competências Necessárias</label>
        <input v-model="form.skills" type="text" class="input" placeholder="React, Node.js, PostgreSQL" />
      </div>
      <div>
        <label class="input-label">Categoria</label>
        <select v-model="form.categoryId" class="select">
          <option value="">Selecionar categoria</option>
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
        </select>
      </div>

      <div class="flex justify-end gap-3 pt-2">
        <NuxtLink to="/projects/my" class="btn-secondary">Cancelar</NuxtLink>
        <button type="submit" class="btn-accent btn-lg" :disabled="loading">
          {{ loading ? "Publicando..." : "Publicar Projecto" }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
const api = useApi();
const loading = ref(false);
const error = ref("");
const success = ref(false);
const categories = ref<any[]>([]);

const form = reactive({
  title: "",
  description: "",
  budget: undefined as number | undefined,
  deadline: "",
  skills: "",
  categoryId: "",
});

onMounted(async () => {
  try {
    const catRes = await api.get("/category", { limit: 50 });
    categories.value = catRes.data ?? catRes ?? [];
  } catch { /* noop */ }
});

const handleSubmit = async () => {
  loading.value = true;
  error.value = "";
  try {
    const payload: any = { title: form.title, description: form.description, budget: form.budget };
    if (form.deadline) payload.deadline = form.deadline;
    if (form.skills) payload.skills = form.skills;
    if (form.categoryId) payload.categoryId = form.categoryId;
    await api.post("/project", payload);
    success.value = true;
    setTimeout(() => navigateTo("/projects/my"), 1500);
  } catch (e: any) {
    error.value = e.message || "Erro ao criar projecto";
  } finally {
    loading.value = false;
  }
};
</script>
