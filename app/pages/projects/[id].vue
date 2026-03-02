<template>
  <div class="space-y-6">
    <LoadingSpinner v-if="loading" text="Carregando projecto..." />

    <template v-else-if="project">
      <!-- Back + Status -->
      <div class="flex items-center gap-3">
        <NuxtLink to="/projects" class="btn-ghost btn-sm">
          ← Voltar
        </NuxtLink>
        <StatusBadge :status="project.status" />
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Project Detail - Left -->
        <div class="lg:col-span-2 space-y-6">
          <div class="card p-6 space-y-4">
            <h1 class="text-xl font-bold text-white">{{ project.title }}</h1>
            <p class="text-surface-300 whitespace-pre-line">{{ project.description }}</p>

            <div v-if="project.skills" class="flex flex-wrap gap-2">
              <span
                v-for="skill in project.skills.split(',')"
                :key="skill"
                class="px-2.5 py-1 rounded-md bg-primary-600/10 text-primary-400 text-xs font-medium border border-primary-500/20"
              >{{ skill.trim() }}</span>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-surface-700">
              <div>
                <p class="text-xs text-surface-500">Orçamento</p>
                <p class="text-sm font-semibold text-success">{{ formatKwanza(project.budget) }}</p>
              </div>
              <div>
                <p class="text-xs text-surface-500">Prazo</p>
                <p class="text-sm font-semibold text-white">{{ project.deadline ? formatDate(project.deadline) : "—" }}</p>
              </div>
              <div>
                <p class="text-xs text-surface-500">Categoria</p>
                <p class="text-sm font-semibold text-white">{{ project.category?.name ?? "—" }}</p>
              </div>
              <div>
                <p class="text-xs text-surface-500">Cliente</p>
                <p class="text-sm font-semibold text-white">{{ project.client?.firstname }} {{ project.client?.lastname }}</p>
              </div>
            </div>
          </div>

          <!-- Proposals for this project -->
          <div class="space-y-4">
            <h2 class="section-title">Propostas ({{ proposals.length }})</h2>
            <ProposalCard
              v-for="p in proposals"
              :key="p.id"
              :proposal="p"
              :show-actions="isOwner"
              @accept="handleProposalStatus(p.id, 'accepted')"
              @reject="handleProposalStatus(p.id, 'rejected')"
            />
            <EmptyState v-if="!proposals.length && !loadingProposals" title="Sem propostas" description="Este projecto ainda não recebeu propostas." />
          </div>
        </div>

        <!-- Sidebar - Right -->
        <div class="space-y-4">
          <!-- Submit Proposal (Freelancer only) -->
          <div v-if="authStore.isFreelancer && project.status === 'open'" class="card p-5 space-y-4">
            <h3 class="font-semibold text-white">Enviar Proposta</h3>
            <div v-if="proposalError" class="p-2 rounded bg-danger/10 text-danger text-xs">{{ proposalError }}</div>
            <div v-if="proposalSuccess" class="p-2 rounded bg-success/10 text-success text-xs">Proposta enviada!</div>
            <form @submit.prevent="submitProposal" class="space-y-3">
              <div>
                <label class="input-label">Carta de Apresentação</label>
                <textarea v-model="proposalForm.coverLetter" class="textarea" rows="4" placeholder="Descreva a sua experiência e abordagem..." required />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="input-label">Preço (AOA)</label>
                  <input v-model.number="proposalForm.proposedPrice" type="number" class="input" required />
                </div>
                <div>
                  <label class="input-label">Dias de Entrega</label>
                  <input v-model.number="proposalForm.deliveryDays" type="number" class="input" required />
                </div>
              </div>
              <button type="submit" class="btn-accent w-full" :disabled="sendingProposal">
                {{ sendingProposal ? "Enviando..." : "Enviar Proposta" }}
              </button>
            </form>
          </div>

          <!-- Client Actions -->
          <div v-if="isOwner && project.status === 'open'" class="card p-5 space-y-3">
            <h3 class="font-semibold text-white">Acções</h3>
            <button class="btn-danger w-full btn-sm" @click="cancelProject">Cancelar Projecto</button>
          </div>
        </div>
      </div>
    </template>

    <EmptyState v-else title="Projecto não encontrado" description="O projecto que procura não existe." />
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const api = useApi();
const authStore = useAuthStore();

const loading = ref(true);
const loadingProposals = ref(true);
const project = ref<any>(null);
const proposals = ref<any[]>([]);

const proposalForm = reactive({ coverLetter: "", proposedPrice: undefined as number | undefined, deliveryDays: undefined as number | undefined });
const sendingProposal = ref(false);
const proposalError = ref("");
const proposalSuccess = ref(false);

const isOwner = computed(() => project.value?.client?.id === authStore.user?.id);

const formatKwanza = (v: number) =>
  new Intl.NumberFormat("pt-AO", { style: "currency", currency: "AOA", maximumFractionDigits: 0 }).format(v);
const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("pt-PT", { day: "2-digit", month: "short", year: "numeric" });

const fetchProposals = async () => {
  if (!project.value) return;
  loadingProposals.value = true;
  try {
    const res = await api.get(`/proposal/project/${project.value.id}`);
    proposals.value = res.data ?? res ?? [];
  } catch { /* noop */ }
  finally { loadingProposals.value = false; }
};

const submitProposal = async () => {
  sendingProposal.value = true;
  proposalError.value = "";
  proposalSuccess.value = false;
  try {
    await api.post("/proposal", { ...proposalForm, projectId: project.value.id });
    proposalSuccess.value = true;
    proposalForm.coverLetter = "";
    proposalForm.proposedPrice = undefined;
    proposalForm.deliveryDays = undefined;
    fetchProposals();
  } catch (e: any) {
    proposalError.value = e.message || "Erro ao enviar proposta";
  } finally {
    sendingProposal.value = false;
  }
};

const handleProposalStatus = async (proposalId: string, status: string) => {
  try {
    await api.patch(`/proposal/${proposalId}/status`, { status });
    fetchProposals();
  } catch (e: any) { alert(e.message); }
};

const cancelProject = async () => {
  if (!confirm("Tem certeza que deseja cancelar este projecto?")) return;
  try {
    await api.patch(`/project/${project.value.id}`, { status: "cancelled" });
    project.value.status = "cancelled";
  } catch (e: any) { alert(e.message); }
};

onMounted(async () => {
  try {
    project.value = await api.get(`/project/${route.params.id}`);
  } catch { /* noop */ }
  finally { loading.value = false; }
  fetchProposals();
});
</script>
