<template>
  <div class="space-y-6">
    <div>
      <h1 class="page-title">Contratos</h1>
      <p class="page-subtitle">Os seus contratos de trabalho</p>
    </div>

    <LoadingSpinner v-if="loading" text="Carregando contratos..." />
    <div v-else-if="contracts.length" class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <ContractCard v-for="c in contracts" :key="c.id" :contract="c" />
    </div>
    <EmptyState v-else title="Sem contratos" description="Não tem contratos activos no momento." />
  </div>
</template>

<script setup lang="ts">
const api = useApi();
const loading = ref(true);
const contracts = ref<any[]>([]);

onMounted(async () => {
  try {
    const res = await api.get("/contract");
    contracts.value = res.data ?? res ?? [];
  } catch { /* noop */ }
  finally { loading.value = false; }
});
</script>
