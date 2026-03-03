<template>
  <div class="max-w-7xl mx-auto space-y-8">
    <LoadingSpinner v-if="loading" />

    <template v-else>
      <!-- Profile Creation Form (when no profile exists) -->
      <div v-if="!hasProfile" class="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 class="page-title">Completar Perfil de Freelancer</h1>
          <p class="page-subtitle">Preencha as informações abaixo para começar a receber propostas</p>
        </div>

        <div v-if="error" class="p-3 rounded-lg bg-danger/10 border border-danger/30 text-danger text-sm">{{ error }}</div>

        <form @submit.prevent="createProfile" class="card p-6 space-y-5">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="input-label">Ocupação *</label>
              <input v-model="form.occupation" type="text" class="input" placeholder="Desenvolvedor Full Stack" required />
            </div>
            <div>
              <label class="input-label">NIF/BI *</label>
              <input v-model="form.taxId" type="text" class="input" placeholder="005123456LA789" required />
            </div>
          </div>
          <div>
            <label class="input-label">Habilidades *</label>
            <input v-model="form.skills" type="text" class="input" placeholder="React, Node.js, TypeScript, PostgreSQL" required />
          </div>
          <div>
            <label class="input-label">Descrição</label>
            <textarea v-model="form.description" class="textarea" rows="3" placeholder="Descreva a sua experiência profissional..." />
          </div>
          <div>
            <label class="input-label">Histórico de Projectos *</label>
            <input v-model="form.projectsHistory" type="text" class="input" placeholder="E-commerce para loja local, Sistema de gestão escolar" required />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="input-label">Certificações *</label>
              <input v-model="form.certifications" type="text" class="input" placeholder="AWS Certified, Google Cloud Associate" required />
            </div>
            <div>
              <label class="input-label">Idiomas *</label>
              <input v-model="form.languages" type="text" class="input" placeholder="Português, Inglês" required />
            </div>
          </div>
          <div>
            <label class="input-label">Portfólio (URL)</label>
            <input v-model="form.portfolio" type="url" class="input" placeholder="https://portfolio.example.com" />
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
          <div class="absolute top-0 right-0 w-64 h-64 bg-primary-600/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
          
          <div class="relative flex flex-col md:flex-row gap-8 items-start md:items-center">
            <div class="relative">
              <div class="w-32 h-32 rounded-3xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-4xl shadow-2xl">
                {{ authStore.initials }}
              </div>
            </div>

            <div class="flex-1 space-y-4">
              <div>
                <div class="flex items-center gap-3 mb-1">
                  <h1 class="text-3xl font-bold text-white tracking-tight">{{ authStore.fullName }}</h1>
                  <span class="px-2 py-0.5 rounded-full bg-success/10 border border-success/20 text-success text-[10px] font-bold uppercase tracking-widest">Freelancer</span>
                </div>
                <p class="text-lg text-surface-400 font-medium">{{ profile.occupation || 'Freelancer Profissional' }}</p>
              </div>

              <div class="flex flex-wrap gap-4 text-sm text-surface-400">
                <div class="flex items-center gap-1.5">
                  <svg class="w-4 h-4 text-surface-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  Angola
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
            </div>
          </div>
        </div>

        <!-- Quick Stats Grid -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="(val, label) in { 'Projectos': stats.projects, 'Propostas': stats.proposals, 'Contratos': stats.contracts, 'Avaliação': stats.rating }" :key="label" class="card p-6 border-surface-800/50">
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
              <div v-if="activeTab === 'about'" class="space-y-8 animate-fade-in text-balance">
                <section class="space-y-3">
                  <h3 class="text-lg font-bold text-white">Sobre Mim</h3>
                  <p class="text-surface-400 leading-relaxed max-w-3xl">
                    {{ profile.description || 'Nenhuma descrição fornecida ainda.' }}
                  </p>
                </section>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <section class="space-y-4">
                    <h3 class="text-sm font-bold text-white uppercase tracking-widest">Habilidades</h3>
                    <div class="flex flex-wrap gap-2">
                      <span v-for="skill in (profile.skills || '').split(',')" :key="skill" class="px-3 py-1 rounded-lg bg-surface-800 border border-surface-700 text-surface-300 text-xs font-medium">
                        {{ skill.trim() }}
                      </span>
                    </div>
                  </section>
                  <section class="space-y-4">
                    <h3 class="text-sm font-bold text-white uppercase tracking-widest">Idiomas</h3>
                    <p class="text-sm text-surface-400">{{ profile.languages || 'Português' }}</p>
                  </section>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <section class="space-y-4">
                    <h3 class="text-sm font-bold text-white uppercase tracking-widest">Certificações</h3>
                    <p class="text-sm text-surface-400">{{ profile.certifications || '—' }}</p>
                  </section>
                  <section class="space-y-4">
                    <h3 class="text-sm font-bold text-white uppercase tracking-widest">Portfólio</h3>
                    <a v-if="profile.portfolio" :href="profile.portfolio" target="_blank" class="text-sm text-primary-400 hover:underline">{{ profile.portfolio }}</a>
                    <p v-else class="text-sm text-surface-500 italic">Nenhum portfólio adicionado</p>
                  </section>
                </div>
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
                <EmptyState v-else title="Sem avaliações" description="Nenhuma avaliação recebida ainda." />
              </div>
            </div>
          </div>

          <!-- Sidebar Widgets -->
          <div class="w-full lg:w-80 space-y-6">
            <!-- Profile Completeness -->
            <div class="card p-6 border-surface-700/50">
              <div class="flex items-center justify-between mb-4">
                  <h3 class="font-bold text-white text-sm">Completar Perfil</h3>
                  <span class="text-accent-400 font-bold text-sm">{{ profileCompleteness }}%</span>
              </div>
              <div class="w-full h-2 bg-surface-900 rounded-full overflow-hidden mb-6">
                  <div class="h-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-500" :style="`width: ${profileCompleteness}%`"></div>
              </div>
              <ul class="space-y-3">
                  <li v-for="item in completenessChecklist" :key="item.t" class="flex items-center gap-3">
                      <div :class="['w-5 h-5 rounded-full flex items-center justify-center', item.d ? 'bg-success/20 text-success' : 'bg-surface-800 text-surface-600']">
                          <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>
                      </div>
                      <span :class="['text-xs', item.d ? 'text-surface-400' : 'text-surface-500 font-medium']">{{ item.t }}</span>
                  </li>
              </ul>
            </div>

            <!-- Quick Actions -->
            <div class="card p-6 space-y-4">
              <h3 class="font-bold text-white text-sm">Links Úteis</h3>
              <div class="space-y-2">
                  <NuxtLink to="/projects" class="block text-xs text-primary-400 hover:underline">Explorar projectos disponíveis</NuxtLink>
                  <NuxtLink to="/proposals/my" class="block text-xs text-primary-400 hover:underline">Ver as minhas propostas</NuxtLink>
                  <NuxtLink to="/contracts" class="block text-xs text-primary-400 hover:underline">Gerir os meus contratos</NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </template>
    </template>

    <!-- Edit Profile Modal -->
    <AppModal :show="editing" @close="editing = false" title="Editar Perfil">
      <form @submit.prevent="updateProfile" class="space-y-4">
        <div>
          <label class="input-label">Ocupação</label>
          <input v-model="editForm.occupation" type="text" class="input" />
        </div>
        <div>
          <label class="input-label">Habilidades</label>
          <input v-model="editForm.skills" type="text" class="input" />
        </div>
        <div>
          <label class="input-label">Descrição</label>
          <textarea v-model="editForm.description" class="textarea" rows="3" />
        </div>
        <div>
          <label class="input-label">Idiomas</label>
          <input v-model="editForm.languages" type="text" class="input" />
        </div>
        <div>
          <label class="input-label">Portfólio (URL)</label>
          <input v-model="editForm.portfolio" type="url" class="input" />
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
const activeTab = ref('about');
const editing = ref(false);
const saving = ref(false);
const error = ref("");
const hasProfile = ref(false);
const profile = ref<any>({});
const reviews = ref<any[]>([]);
const stats = reactive({ projects: 0, proposals: 0, contracts: 0, rating: "—", reviewCount: 0 });

const tabs = [
  { id: 'about', label: 'Sobre Mim' },
  { id: 'reviews', label: 'Avaliações' },
];

const form = reactive({
  occupation: "",
  taxId: "",
  skills: "",
  description: "",
  projectsHistory: "",
  certifications: "",
  languages: "",
  portfolio: "",
});
const editForm = reactive({
  occupation: "",
  skills: "",
  description: "",
  languages: "",
  portfolio: "",
});

const completenessChecklist = computed(() => [
  { t: 'Perfil criado', d: hasProfile.value },
  { t: 'Descrição preenchida', d: !!profile.value.description },
  { t: 'Habilidades adicionadas', d: !!profile.value.skills },
  { t: 'Portfólio adicionado', d: !!profile.value.portfolio },
  { t: 'Certificações adicionadas', d: !!profile.value.certifications },
]);

const profileCompleteness = computed(() => {
  const items = completenessChecklist.value;
  const done = items.filter(i => i.d).length;
  return Math.round((done / items.length) * 100);
});

const startEditing = () => {
  Object.assign(editForm, {
    occupation: profile.value.occupation || "",
    skills: profile.value.skills || "",
    description: profile.value.description || "",
    languages: profile.value.languages || "",
    portfolio: profile.value.portfolio || "",
  });
  editing.value = true;
};

const createProfile = async () => {
  saving.value = true;
  error.value = "";
  try {
    const res = await api.post("/profile/freelancer", form);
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
    const res = await api.patch("/profile/freelancer", editForm);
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
    const [profRes, propRes, contRes] = await Promise.all([
      api.get("/profile/freelancer"),
      api.get("/proposal/my"),
      api.get("/contract")
    ]);
    
    profile.value = profRes;
    hasProfile.value = true;
    stats.proposals = propRes.total ?? (Array.isArray(propRes) ? propRes.length : 0);
    stats.contracts = contRes.total ?? (Array.isArray(contRes) ? contRes.length : 0);

    Object.assign(editForm, {
      occupation: profRes.occupation,
      skills: profRes.skills,
      description: profRes.description,
      languages: profRes.languages,
      portfolio: profRes.portfolio,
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
    console.warn('Perfil não encontrado, mostrando formulário de criação:', e);
    hasProfile.value = false;
  } finally {
    loading.value = false;
  }
});
</script>
