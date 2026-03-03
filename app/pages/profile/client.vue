<template>
  <div class="max-w-7xl mx-auto space-y-8">
    <LoadingSpinner v-if="loading" />

    <template v-else>
      <!-- Profile Creation Form (when no profile exists) -->
      <div v-if="!hasProfile" class="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 class="page-title">Completar Perfil de Cliente</h1>
          <p class="page-subtitle">Preencha as informações da sua empresa para publicar projectos</p>
        </div>

        <div v-if="error" class="p-3 rounded-lg bg-danger/10 border border-danger/30 text-danger text-sm">{{ error }}</div>

        <form @submit.prevent="createProfile" class="card p-6 space-y-5">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="input-label">Nome da Empresa *</label>
              <input v-model="form.name" type="text" class="input" placeholder="Empresa XYZ Lda" required />
            </div>
            <div>
              <label class="input-label">NIF *</label>
              <input v-model="form.taxId" type="text" class="input" placeholder="005987654LA321" required />
            </div>
          </div>
          <div>
            <label class="input-label">Localização *</label>
            <input v-model="form.location" type="text" class="input" placeholder="Luanda, Angola" required />
          </div>
          <div>
            <label class="input-label">Descrição</label>
            <textarea v-model="form.description" class="textarea" rows="3" placeholder="Descreva a sua empresa..." />
          </div>
          <button type="submit" class="btn-accent w-full btn-lg" :disabled="saving">
            {{ saving ? "Criando perfil..." : "Criar Perfil" }}
          </button>
        </form>
      </div>

      <!-- Profile View (when profile exists) -->
      <template v-else>
        <!-- Profile Header Area -->
        <div class="card p-8 bg-gradient-to-br from-surface-800 to-surface-900 border-surface-700/50 relative overflow-hidden">
          <div class="absolute top-0 right-0 w-64 h-64 bg-accent-600/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
          
          <div class="relative flex flex-col md:flex-row gap-8 items-start md:items-center">
            <div class="relative">
              <div class="w-32 h-32 rounded-3xl bg-surface-900 border border-surface-700 flex items-center justify-center text-white font-bold text-4xl shadow-2xl overflow-hidden">
                {{ authStore.initials }}
              </div>
            </div>

            <div class="flex-1 space-y-4">
              <div>
                <div class="flex items-center gap-3 mb-1">
                  <h1 class="text-3xl font-bold text-white tracking-tight">{{ profile.name || authStore.fullName }}</h1>
                  <span class="px-2 py-0.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-[10px] font-bold uppercase tracking-widest">Empresa</span>
                </div>
                <p class="text-lg text-surface-400 font-medium">{{ profile.location || 'Angola' }}</p>
              </div>

              <div class="flex flex-wrap gap-4 text-sm text-surface-400">
                <div class="flex items-center gap-1.5">
                  <svg class="w-4 h-4 text-surface-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  Membro desde {{ memberSince }}
                </div>
                <div class="flex items-center gap-1.5">
                  <svg class="w-4 h-4 text-warning" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  <span class="font-bold text-white">{{ stats.rating }}</span>
                  <span class="text-xs text-surface-500">({{ stats.reviewCount }} Avaliações)</span>
                </div>
              </div>
            </div>

            <div class="flex flex-col gap-3 w-full md:w-auto">
              <button class="btn-primary" @click="startEditing">Editar Perfil</button>
              <NuxtLink to="/projects/create" class="btn-secondary bg-surface-700 text-center">Publicar Novo Job</NuxtLink>
            </div>
          </div>
        </div>

        <!-- Quick Stats Grid -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="(val, label) in { 'Jobs Publicados': stats.projects, 'Contratos': stats.contracts, 'Avaliação': stats.rating, 'Avaliações': stats.reviewCount }" :key="label" class="card p-6 border-surface-800/50">
            <p class="text-[10px] font-bold text-surface-500 uppercase tracking-widest mb-1">{{ label }}</p>
            <p class="text-2xl font-bold text-white">{{ val }}</p>
          </div>
        </div>

        <div class="flex flex-col lg:flex-row gap-8">
          <!-- Main Content (Tabs) -->
          <div class="flex-1 space-y-6">
            <div class="flex items-center gap-8 border-b border-surface-800">
              <button 
                v-for="tab in tabs" 
                :key="tab.id"
                @click="activeTab = tab.id"
                :class="[
                  'pb-4 text-sm font-bold transition-all relative',
                  activeTab === tab.id ? 'text-primary-400' : 'text-surface-500 hover:text-surface-300'
                ]"
              >
                {{ tab.label }}
                <div v-if="activeTab === tab.id" class="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-400 rounded-full"></div>
              </button>
            </div>

            <div class="min-h-[400px]">
              <!-- About Tab -->
              <div v-if="activeTab === 'about'" class="space-y-8 animate-fade-in">
                <section class="space-y-3">
                  <h3 class="text-lg font-bold text-white">Sobre a Empresa</h3>
                  <p class="text-surface-400 leading-relaxed max-w-3xl">
                    {{ profile.description || 'Nenhuma descrição fornecida ainda.' }}
                  </p>
                </section>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <section class="space-y-4">
                    <h3 class="text-sm font-bold text-white uppercase tracking-widest">Informações Fiscais</h3>
                    <div class="space-y-2">
                      <p class="text-xs text-surface-500">NIF</p>
                      <p class="text-sm text-surface-300 font-mono">{{ profile.taxId || '---' }}</p>
                    </div>
                  </section>
                  <section class="space-y-4">
                    <h3 class="text-sm font-bold text-white uppercase tracking-widest">Sede</h3>
                    <p class="text-sm text-surface-400">{{ profile.location || 'Luanda, Angola' }}</p>
                  </section>
                </div>
              </div>

              <!-- Projects Tab -->
              <div v-if="activeTab === 'projects'" class="space-y-4 animate-fade-in">
                <div v-if="recentProjects.length" class="space-y-3">
                  <div v-for="p in recentProjects" :key="p.id" class="card p-4 flex items-center justify-between hover:border-surface-600 transition-colors">
                      <div>
                          <h4 class="font-bold text-white">{{ p.title }}</h4>
                          <p class="text-xs text-surface-500 mt-1">Publicado em {{ formatDate(p.createdAt) }}</p>
                      </div>
                      <div class="flex items-center gap-4">
                          <StatusBadge :status="p.status" />
                          <NuxtLink :to="`/projects/${p.id}`" class="text-primary-400 hover:text-primary-300 text-sm font-medium">Ver Propostas</NuxtLink>
                      </div>
                  </div>
                </div>
                <EmptyState v-else title="Nenhum job activo" description="Publique um job para começar a receber propostas." />
              </div>
              
              <!-- Reviews Tab -->
              <div v-if="activeTab === 'reviews'" class="animate-fade-in space-y-4">
                <div v-if="reviews.length" class="space-y-4">
                  <div v-for="r in reviews" :key="r.id" class="card p-5 space-y-3">
                    <div class="flex items-center justify-between">
                      <p class="font-semibold text-white text-sm">{{ r.reviewer?.firstname }} {{ r.reviewer?.lastname }}</p>
                      <div class="flex items-center gap-1">
                        <svg v-for="i in 5" :key="i" class="w-4 h-4" :class="i <= r.rating ? 'text-warning' : 'text-surface-700'" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </div>
                    </div>
                    <p class="text-sm text-surface-400">{{ r.comment || 'Sem comentário.' }}</p>
                  </div>
                </div>
                <EmptyState v-else title="Sem avaliações" description="Ainda não recebeu avaliações de freelancers." />
              </div>
            </div>
          </div>

          <!-- Sidebar Widgets -->
          <div class="w-full lg:w-80 space-y-6">
            <!-- Quick Help -->
            <div class="card p-6 space-y-4">
              <h3 class="font-bold text-white text-sm">Acções Rápidas</h3>
              <div class="space-y-2">
                  <NuxtLink to="/projects/create" class="block text-xs text-primary-400 hover:underline">Publicar novo projecto</NuxtLink>
                  <NuxtLink to="/projects/my" class="block text-xs text-primary-400 hover:underline">Ver os meus projectos</NuxtLink>
                  <NuxtLink to="/contracts" class="block text-xs text-primary-400 hover:underline">Gerir contratos</NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </template>
    </template>

    <!-- Edit Profile Modal -->
    <AppModal :show="editing" @close="editing = false" title="Editar Perfil da Empresa">
      <form @submit.prevent="updateProfile" class="space-y-4">
        <div>
          <label class="input-label">Nome da Empresa</label>
          <input v-model="editForm.name" type="text" class="input" />
        </div>
        <div>
          <label class="input-label">Localização</label>
          <input v-model="editForm.location" type="text" class="input" />
        </div>
        <div>
          <label class="input-label">Descrição</label>
          <textarea v-model="editForm.description" class="textarea" rows="3" />
        </div>
        <div class="flex justify-end gap-3 pt-2">
          <button type="button" class="btn-secondary" @click="editing = false">Cancelar</button>
          <button type="submit" class="btn-accent" :disabled="saving">
            {{ saving ? "Salvando..." : "Salvar Alterações" }}
          </button>
        </div>
      </form>
    </AppModal>
  </div>
</template>

<script setup lang="ts">
const api = useApi();
const authStore = useAuthStore();

const loading = ref(true);
const saving = ref(false);
const editing = ref(false);
const activeTab = ref('about');
const error = ref("");
const hasProfile = ref(false);
const profile = ref<any>({});
const recentProjects = ref<any[]>([]);
const reviews = ref<any[]>([]);
const stats = reactive({ projects: 0, contracts: 0, rating: "—", reviewCount: 0 });

const memberSince = computed(() => {
  return new Date().getFullYear().toString();
});

const tabs = [
  { id: 'about', label: 'Sobre a Empresa' },
  { id: 'projects', label: 'Projectos Publicados' },
  { id: 'reviews', label: 'Avaliações' },
];

const form = reactive({ name: "", taxId: "", location: "", description: "" });
const editForm = reactive({ name: "", location: "", description: "" });

const formatDate = (d: string) => d ? new Date(d).toLocaleDateString('pt-AO') : '---';

const startEditing = () => {
  Object.assign(editForm, { 
    name: profile.value.name || "",
    location: profile.value.location || "", 
    description: profile.value.description || "" 
  });
  editing.value = true;
};

const createProfile = async () => {
  saving.value = true;
  error.value = "";
  try {
    const res = await api.post("/profile/client", form);
    profile.value = res;
    hasProfile.value = true;
  } catch (e: any) {
    error.value = e.message;
  } finally {
    saving.value = false;
  }
};

const updateProfile = async () => {
  saving.value = true;
  try {
    const res = await api.patch("/profile/client", editForm);
    profile.value = res;
    editing.value = false;
  } catch (e: any) {
    alert(e.message);
  } finally {
    saving.value = false;
  }
};

onMounted(async () => {
  try {
    const [profRes, projRes, contRes] = await Promise.all([
      api.get("/profile/client"),
      api.get("/project/my", { limit: 10 }),
      api.get("/contract")
    ]);
    
    profile.value = profRes;
    hasProfile.value = true;
    recentProjects.value = projRes.data ?? projRes ?? [];
    stats.projects = projRes.total ?? (Array.isArray(projRes) ? projRes.length : recentProjects.value.length);
    stats.contracts = contRes.total ?? (Array.isArray(contRes) ? contRes.length : 0);

    Object.assign(editForm, { 
        name: profRes.name, 
        location: profRes.location, 
        description: profRes.description 
    });

    // Fetch reviews and rating
    try {
      const [reviewsRes, ratingRes] = await Promise.all([
        api.get(`/review/user/${authStore.user?.id}`),
        api.get(`/review/user/${authStore.user?.id}/rating`)
      ]);
      reviews.value = reviewsRes.data ?? reviewsRes ?? [];
      stats.reviewCount = reviews.value.length;
      stats.rating = ratingRes.average ? Number(ratingRes.average).toFixed(1) : "—";
    } catch { /* noop */ }

  } catch (e) {
    console.warn('Erro ao carregar perfil de cliente:', e);
    hasProfile.value = false;
  } finally {
    loading.value = false;
  }
});
</script>
