<template>
  <div class="space-y-6">
    <NuxtLink to="/contracts" class="btn-ghost btn-sm">← Voltar aos contratos</NuxtLink>

    <LoadingSpinner v-if="loading" text="Carregando contrato..." />

    <template v-else-if="contract">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Main Info -->
        <div class="lg:col-span-2 space-y-6">
          <div class="card p-6 space-y-4">
            <div class="flex items-center justify-between">
              <h1 class="text-xl font-bold text-white">{{ contract.project?.title ?? 'Contrato' }}</h1>
              <StatusBadge :status="contract.status" />
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-surface-700">
              <div>
                <p class="text-xs text-surface-500">Preço Acordado</p>
                <p class="text-sm font-semibold text-success">{{ formatKwanza(contract.agreedPrice) }}</p>
              </div>
              <div>
                <p class="text-xs text-surface-500">Dias de Entrega</p>
                <p class="text-sm font-semibold text-white">{{ contract.agreedDeliveryDays }} dias</p>
              </div>
              <div>
                <p class="text-xs text-surface-500">Cliente</p>
                <p class="text-sm font-semibold text-white">{{ contract.client?.firstname }} {{ contract.client?.lastname }}</p>
              </div>
              <div>
                <p class="text-xs text-surface-500">Freelancer</p>
                <p class="text-sm font-semibold text-white">{{ contract.freelancer?.firstname }} {{ contract.freelancer?.lastname }}</p>
              </div>
            </div>
          </div>

          <!-- Reviews -->
          <div class="space-y-4">
            <h2 class="section-title">Avaliações</h2>
            <ReviewCard v-for="r in reviews" :key="r.id" :review="r" />
            <EmptyState v-if="!reviews.length" title="Sem avaliações" description="Nenhuma avaliação para este contrato." />
          </div>
        </div>

        <!-- Actions Sidebar -->
        <div class="space-y-4">
          <!-- Status Update -->
          <div v-if="contract.status === 'active'" class="card p-5 space-y-3">
            <h3 class="font-semibold text-white">Acções</h3>
            <button class="btn-primary w-full btn-sm" @click="updateContractStatus('completed')">
              ✓ Marcar como Concluído
            </button>
            <button class="btn-danger w-full btn-sm" @click="updateContractStatus('cancelled')">
              ✗ Cancelar Contrato
            </button>
          </div>

          <!-- Leave Review -->
          <div v-if="contract.status === 'completed'" class="card p-5 space-y-3">
            <h3 class="font-semibold text-white">Avaliar</h3>
            <div v-if="reviewSuccess" class="p-2 rounded bg-success/10 text-success text-xs">Avaliação enviada!</div>
            <form @submit.prevent="submitReview" class="space-y-3">
              <StarRating v-model="reviewForm.rating" :interactive="true" :show-label="true" />
              <textarea v-model="reviewForm.comment" class="textarea" rows="3" placeholder="Escreva a sua avaliação..." />
              <button type="submit" class="btn-accent w-full btn-sm" :disabled="sendingReview">
                {{ sendingReview ? "Enviando..." : "Enviar Avaliação" }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </template>

    <EmptyState v-else title="Contrato não encontrado" />
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const api = useApi();
const authStore = useAuthStore();

const loading = ref(true);
const contract = ref<any>(null);
const reviews = ref<any[]>([]);

const reviewForm = reactive({ rating: 5, comment: "" });
const sendingReview = ref(false);
const reviewSuccess = ref(false);

const formatKwanza = (v: number) =>
  new Intl.NumberFormat("pt-AO", { style: "currency", currency: "AOA", maximumFractionDigits: 0 }).format(v);

const updateContractStatus = async (status: string) => {
  if (!confirm(`Tem certeza que deseja alterar o estado para "${status}"?`)) return;
  try {
    await api.patch(`/contract/${contract.value.id}/status`, { status });
    contract.value.status = status;
  } catch (e: any) { alert(e.message); }
};

const submitReview = async () => {
  sendingReview.value = true;
  try {
    const revieweeId = authStore.user?.id === contract.value.client?.id
      ? contract.value.freelancer?.id
      : contract.value.client?.id;
    await api.post("/review", {
      rating: reviewForm.rating,
      comment: reviewForm.comment,
      contractId: contract.value.id,
      revieweeId,
    });
    reviewSuccess.value = true;
    reviewForm.comment = "";
  } catch (e: any) { alert(e.message); }
  finally { sendingReview.value = false; }
};

onMounted(async () => {
  try {
    contract.value = await api.get(`/contract/${route.params.id}`);
    if (contract.value?.client?.id) {
      const res = await api.get(`/review/user/${contract.value.freelancer?.id}`);
      reviews.value = res.data ?? res ?? [];
    }
  } catch { /* noop */ }
  finally { loading.value = false; }
});
</script>
