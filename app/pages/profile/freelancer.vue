<template>
  <div class="max-w-7xl mx-auto space-y-8">
    <LoadingSpinner v-if="loading" />

    <template v-else>
      <!-- Profile Header Area -->
      <div class="card p-8 bg-gradient-to-br from-surface-800 to-surface-900 border-surface-700/50 relative overflow-hidden">
        <div class="absolute top-0 right-0 w-64 h-64 bg-primary-600/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
        
        <div class="relative flex flex-col md:flex-row gap-8 items-start md:items-center">
          <div class="relative">
            <div class="w-32 h-32 rounded-3xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-4xl shadow-2xl">
              {{ authStore.initials }}
            </div>
            <button class="absolute -bottom-2 -right-2 p-2 bg-surface-700 rounded-xl border border-surface-600 hover:bg-surface-600 transition-colors">
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </button>
          </div>

          <div class="flex-1 space-y-4">
            <div>
              <div class="flex items-center gap-3 mb-1">
                <h1 class="text-3xl font-bold text-white tracking-tight">{{ authStore.fullName }}</h1>
                <span class="px-2 py-0.5 rounded-full bg-success/10 border border-success/20 text-success text-[10px] font-bold uppercase tracking-widest">Verificado</span>
              </div>
              <p class="text-lg text-surface-400 font-medium">{{ profile.occupation || 'Freelancer Profissional' }}</p>
            </div>

            <div class="flex flex-wrap gap-4 text-sm text-surface-400">
              <div class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-surface-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                Luanda, Angola
              </div>
              <div class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-warning" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                <span class="font-bold text-white">{{ stats.rating }}</span>
                <span class="text-xs text-surface-500">(12 Avaliações)</span>
              </div>
            </div>
          </div>

          <div class="flex flex-col gap-3 w-full md:w-auto">
            <button class="btn-primary" @click="editing = true">Editar Perfil</button>
            <button class="btn-secondary bg-surface-700">Partilhar</button>
          </div>
        </div>
      </div>

      <!-- Quick Stats Grid -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div v-for="(val, label) in { 'Ganhos': '250k+', 'Projectos': stats.projects, 'Propostas': stats.proposals, 'Contratos': stats.contracts }" :key="label" class="card p-6 border-surface-800/50">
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
            </div>

            <!-- Portfolio Tab -->
            <div v-if="activeTab === 'portfolio'" class="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
              <div v-for="i in 4" :key="i" class="card overflow-hidden group">
                <div class="h-48 bg-surface-800 flex items-center justify-center">
                  <svg class="w-12 h-12 text-surface-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                </div>
                <div class="p-4">
                  <h4 class="font-bold text-white group-hover:text-primary-400 transition-colors">Projecto Exemplo {{ i }}</h4>
                  <p class="text-xs text-surface-500 mt-1">Desenvolvimento Web • 2024</p>
                </div>
              </div>
              <button class="md:col-span-2 border-2 border-dashed border-surface-800 rounded-2xl p-8 text-surface-500 hover:text-surface-300 hover:border-surface-700 transition-all flex flex-col items-center gap-3">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
                <span class="font-bold">Adicionar ao Portfólio</span>
              </button>
            </div>
            
            <div v-if="activeTab === 'reviews'" class="animate-fade-in flex items-center justify-center p-20 text-surface-500 italic">
              Nenhuma avaliação para mostrar ainda.
            </div>

            <div v-if="activeTab === 'earnings'" class="animate-fade-in space-y-6">
                <div class="card p-6 bg-primary-600/5 border-primary-500/20">
                    <h3 class="text-sm font-bold text-primary-400 uppercase tracking-widest mb-4">Resumo Financeiro</h3>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <p class="text-xs text-surface-500 mb-1">Disponível para levantamento</p>
                            <p class="text-2xl font-bold text-white">45.000,00 AOA</p>
                        </div>
                        <div>
                            <p class="text-xs text-surface-500 mb-1">Em processamento</p>
                            <p class="text-2xl font-bold text-white">12.500,00 AOA</p>
                        </div>
                        <div>
                            <button class="btn-accent w-full">Levantar Fundos</button>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>

        <!-- Sidebar Widgets -->
        <div class="w-full lg:w-80 space-y-6">
          <!-- Profile Completeness -->
          <div class="card p-6 border-surface-700/50">
            <div class="flex items-center justify-between mb-4">
                <h3 class="font-bold text-white text-sm">Completar Perfil</h3>
                <span class="text-accent-400 font-bold text-sm">65%</span>
            </div>
            <div class="w-full h-2 bg-surface-900 rounded-full overflow-hidden mb-6">
                <div class="h-full bg-gradient-to-r from-primary-500 to-accent-500 w-[65%]"></div>
            </div>
            <ul class="space-y-3">
                <li v-for="item in [{t:'Foto de Perfil', d: true}, {t:'Experiência Profissional', d: true}, {t:'Adicionar Portfólio', d: false}, {t:'Verificar Identidade', d: false}]" :key="item.t" class="flex items-center gap-3">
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
                <a href="#" class="block text-xs text-primary-400 hover:underline">Como melhorar o meu perfil?</a>
                <a href="#" class="block text-xs text-primary-400 hover:underline">Dicas para propostas irresistíveis</a>
                <a href="#" class="block text-xs text-primary-400 hover:underline">Tabela de taxas e comissões</a>
            </div>
          </div>
        </div>
      </div>
    </template>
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
const stats = reactive({ projects: 0, proposals: 0, contracts: 0, rating: "—" });

const tabs = [
  { id: 'about', label: 'Sobre Mim' },
  { id: 'portfolio', label: 'Portfólio' },
  { id: 'reviews', label: 'Avaliações' },
  { id: 'earnings', label: 'Ganhos' }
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
    const [profRes, projRes, propRes, contRes] = await Promise.all([
      api.get("/profile/freelancer"),
      api.get("/project/my", { limit: 1 }),
      api.get("/proposal/my", { limit: 1 }),
      api.get("/contract", { limit: 1 })
    ]);
    
    profile.value = profRes;
    hasProfile.value = true;
    stats.projects = projRes.total ?? (Array.isArray(projRes) ? projRes.length : 0);
    stats.proposals = propRes.total ?? (Array.isArray(propRes) ? propRes.length : 0);
    stats.contracts = contRes.total ?? (Array.isArray(contRes) ? contRes.length : 0);

    Object.assign(editForm, {
      occupation: profRes.occupation,
      skills: profRes.skills,
      description: profRes.description,
      languages: profRes.languages,
      portfolio: profRes.portfolio,
    });

    const ratingRes = await api.get(`/review/user/${authStore.user?.id}/rating`);
    stats.rating = ratingRes.average ? Number(ratingRes.average).toFixed(1) : "—";
  } catch (e) {
    console.warn('Alguns dados não puderam ser carregados:', e);
    hasProfile.value = false;
  } finally {
    loading.value = false;
  }
});
</script>
