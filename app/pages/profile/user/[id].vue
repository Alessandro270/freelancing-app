<template>
  <div class="max-w-7xl mx-auto space-y-8">
    <LoadingSpinner v-if="loading" />

    <template v-else-if="user">
      <!-- Profile Header -->
      <div class="card p-8 bg-gradient-to-br from-surface-800 to-surface-900 border-surface-700/50 relative overflow-hidden">
        <div class="absolute top-0 right-0 w-64 h-64 bg-primary-600/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
        
        <div class="relative flex flex-col md:flex-row gap-8 items-start md:items-center">
          <div class="w-28 h-28 rounded-3xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-3xl shadow-2xl">
            {{ userInitials }}
          </div>

          <div class="flex-1 space-y-4">
            <div>
              <div class="flex items-center gap-3 mb-1 flex-wrap">
                <h1 class="text-3xl font-bold text-white tracking-tight">{{ user.firstname }} {{ user.lastname }}</h1>
                <span 
                  :class="[
                    'px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest border',
                    user.role === 'freelancer' 
                      ? 'bg-success/10 border-success/20 text-success' 
                      : 'bg-primary-500/10 border-primary-500/20 text-primary-400'
                  ]"
                >
                  {{ user.role === 'freelancer' ? 'Freelancer' : 'Cliente' }}
                </span>
              </div>
              <p v-if="freelancerProfile?.occupation" class="text-lg text-surface-400 font-medium">{{ freelancerProfile.occupation }}</p>
              <p v-else-if="clientProfile?.name" class="text-lg text-surface-400 font-medium">{{ clientProfile.name }}</p>
            </div>

            <div class="flex flex-wrap gap-4 text-sm text-surface-400">
              <div v-if="clientProfile?.location" class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-surface-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                {{ clientProfile.location }}
              </div>
              <div v-else class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-surface-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                Angola
              </div>
              <div class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-warning" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                <span class="font-bold text-white">{{ avgRating }}</span>
                <span class="text-xs text-surface-500">({{ reviews.length }} Avaliações)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="flex flex-col lg:flex-row gap-8">
        <!-- Main Content -->
        <div class="flex-1 space-y-6">
          <div class="flex items-center gap-8 border-b border-surface-800">
            <button 
              v-for="tab in visibleTabs" 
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

          <div class="min-h-[300px]">
            <!-- About Tab (Freelancer) -->
            <div v-if="activeTab === 'about' && freelancerProfile" class="space-y-8 animate-fade-in">
              <section v-if="freelancerProfile.description" class="space-y-3">
                <h3 class="text-lg font-bold text-white">Sobre</h3>
                <p class="text-surface-400 leading-relaxed max-w-3xl">{{ freelancerProfile.description }}</p>
              </section>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <section v-if="freelancerProfile.skills" class="space-y-4">
                  <h3 class="text-sm font-bold text-white uppercase tracking-widest">Habilidades</h3>
                  <div class="flex flex-wrap gap-2">
                    <span v-for="skill in freelancerProfile.skills.split(',')" :key="skill" class="px-3 py-1 rounded-lg bg-surface-800 border border-surface-700 text-surface-300 text-xs font-medium">
                      {{ skill.trim() }}
                    </span>
                  </div>
                </section>
                <section v-if="freelancerProfile.languages" class="space-y-4">
                  <h3 class="text-sm font-bold text-white uppercase tracking-widest">Idiomas</h3>
                  <p class="text-sm text-surface-400">{{ freelancerProfile.languages }}</p>
                </section>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <section v-if="freelancerProfile.certifications" class="space-y-4">
                  <h3 class="text-sm font-bold text-white uppercase tracking-widest">Certificações</h3>
                  <p class="text-sm text-surface-400">{{ freelancerProfile.certifications }}</p>
                </section>
                <section v-if="freelancerProfile.projectsHistory" class="space-y-4">
                  <h3 class="text-sm font-bold text-white uppercase tracking-widest">Histórico de Projectos</h3>
                  <p class="text-sm text-surface-400">{{ freelancerProfile.projectsHistory }}</p>
                </section>
              </div>

              <section v-if="freelancerProfile.portfolio" class="space-y-4">
                <h3 class="text-sm font-bold text-white uppercase tracking-widest">Portfólio</h3>
                <a :href="freelancerProfile.portfolio" target="_blank" class="text-sm text-primary-400 hover:underline">{{ freelancerProfile.portfolio }}</a>
              </section>
            </div>

            <!-- About Tab (Client) -->
            <div v-if="activeTab === 'about' && clientProfile && !freelancerProfile" class="space-y-8 animate-fade-in">
              <section v-if="clientProfile.description" class="space-y-3">
                <h3 class="text-lg font-bold text-white">Sobre a Empresa</h3>
                <p class="text-surface-400 leading-relaxed max-w-3xl">{{ clientProfile.description }}</p>
              </section>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <section class="space-y-4">
                  <h3 class="text-sm font-bold text-white uppercase tracking-widest">Sede</h3>
                  <p class="text-sm text-surface-400">{{ clientProfile.location || 'Angola' }}</p>
                </section>
              </div>
            </div>

            <!-- No profile info -->
            <div v-if="activeTab === 'about' && !freelancerProfile && !clientProfile" class="flex items-center justify-center p-20 text-surface-500 italic">
              Este utilizador ainda não completou o perfil.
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
              <EmptyState v-else title="Sem avaliações" description="Este utilizador ainda não recebeu avaliações." />
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="w-full lg:w-72 space-y-6">
          <!-- Contact Info -->
          <div class="card p-6 space-y-4">
            <h3 class="font-bold text-white text-sm">Informações</h3>
            <div class="space-y-3 text-sm">
              <div v-if="user.email" class="flex items-center gap-2 text-surface-400">
                <svg class="w-4 h-4 text-surface-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                {{ user.email }}
              </div>
              <div v-if="user.phone" class="flex items-center gap-2 text-surface-400">
                <svg class="w-4 h-4 text-surface-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                {{ user.phone }}
              </div>
              <div class="flex items-center gap-2 text-surface-400">
                <svg class="w-4 h-4 text-surface-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                {{ user.role === 'freelancer' ? 'Freelancer' : 'Cliente' }}
              </div>
            </div>
          </div>

          <!-- Rating Card -->
          <div v-if="avgRating !== '—'" class="card p-6 bg-warning/5 border-warning/20 space-y-3">
            <h3 class="font-bold text-white text-sm">Avaliação Média</h3>
            <div class="flex items-center gap-3">
              <span class="text-4xl font-bold text-warning">{{ avgRating }}</span>
              <div class="flex flex-col">
                <div class="flex items-center gap-0.5">
                  <svg v-for="i in 5" :key="i" class="w-4 h-4" :class="i <= Math.round(Number(avgRating)) ? 'text-warning' : 'text-surface-700'" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <span class="text-xs text-surface-500">{{ reviews.length }} avaliações</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <EmptyState v-else title="Utilizador não encontrado" description="O perfil que procura não existe." />
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const api = useApi();

const loading = ref(true);
const activeTab = ref('about');
const user = ref<any>(null);
const freelancerProfile = ref<any>(null);
const clientProfile = ref<any>(null);
const reviews = ref<any[]>([]);
const avgRating = ref("—");

const userInitials = computed(() => {
  if (!user.value) return '?';
  return `${user.value.firstname?.[0] ?? ''}${user.value.lastname?.[0] ?? ''}`.toUpperCase();
});

const visibleTabs = computed(() => {
  const tabs = [{ id: 'about', label: 'Sobre' }];
  tabs.push({ id: 'reviews', label: `Avaliações (${reviews.value.length})` });
  return tabs;
});

onMounted(async () => {
  const userId = route.params.id as string;
  try {
    // Fetch user basic info
    user.value = await api.get(`/user/${userId}`);

    // Try to load freelancer or client profile depending on user role
    // We try both since the API doesn't expose a generic profile endpoint
    if (user.value.role === 'freelancer') {
      try {
        // Note: The API needs the freelancer's own profile endpoint 
        // For now we use the user data we already have
      } catch { /* noop */ }
    }

    // Fetch reviews and rating
    const [reviewsRes, ratingRes] = await Promise.all([
      api.get(`/review/user/${userId}`),
      api.get(`/review/user/${userId}/rating`)
    ]);
    reviews.value = reviewsRes.data ?? reviewsRes ?? [];
    avgRating.value = ratingRes.average ? Number(ratingRes.average).toFixed(1) : "—";

  } catch (e) {
    console.error('Erro ao carregar perfil:', e);
    user.value = null;
  } finally {
    loading.value = false;
  }
});
</script>
