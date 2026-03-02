<template>
  <div class="space-y-6">
    <div>
      <h1 class="page-title">Minhas Propostas</h1>
      <p class="page-subtitle">Propostas que enviou para projectos</p>
    </div>

    <LoadingSpinner v-if="loading" text="Carregando propostas..." />
    <div v-else-if="proposals.length" class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div v-for="p in proposals" :key="p.id" class="card p-5 space-y-3">
        <div class="flex items-start justify-between gap-2">
          <NuxtLink :to="`/projects/${p.project?.id}`" class="font-semibold text-white hover:text-primary-400 transition-colors line-clamp-1">
            {{ p.project?.title ?? "Projecto" }}
          </NuxtLink>
          <StatusBadge :status="p.status" />
        </div>
        <p class="text-sm text-surface-300 line-clamp-2">{{ p.coverLetter }}</p>
        <div class="flex items-center gap-4 text-sm border-t border-surface-700 pt-3">
          <span class="text-success font-semibold">{{ formatKwanza(p.proposedPrice) }}</span>
          <span class="text-surface-400">{{ p.deliveryDays }} dias</span>
        </div>
        <button
          v-if="p.status === 'pending'"
          class="btn-ghost btn-sm text-danger"
          @click="withdrawProposal(p.id)"
        >Retirar Proposta</button>
      </div>
    </div>
    <EmptyState v-else title="Sem propostas" description="Ainda não enviou nenhuma proposta. Explore os projectos disponíveis!">
      <template #action>
        <NuxtLink to="/projects" class="btn-primary">Explorar Projectos</NuxtLink>
      </template>
    </EmptyState>
  </div>
</template>

<script setup lang="ts">
const api = useApi();
const loading = ref(true);
const proposals = ref<any[]>([]);

const formatKwanza = (v: number) =>
  new Intl.NumberFormat("pt-AO", { style: "currency", currency: "AOA", maximumFractionDigits: 0 }).format(v);

const fetchProposals = async () => {
  loading.value = true;
  try {
    const res = await api.get("/proposal/my");
    proposals.value = res.data ?? res ?? [];
  } catch { /* noop */ }
  finally { loading.value = false; }
};

const withdrawProposal = async (id: string) => {
  if (!confirm("Tem certeza que deseja retirar esta proposta?")) return;
  try {
    await api.patch(`/proposal/${id}/status`, { status: "withdrawn" });
    fetchProposals();
  } catch (e: any) { alert(e.message); }
};

onMounted(fetchProposals);
</script>
