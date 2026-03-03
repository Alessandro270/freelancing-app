<template>
  <div class="relative min-h-screen">
    <!-- Background Decor -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-24 -left-24 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl"></div>
      <div class="absolute top-1/2 -right-48 w-80 h-80 bg-accent-600/10 rounded-full blur-3xl"></div>
    </div>

    <!-- Hero Content -->
    <div class="relative pt-20 lg:pt-32 pb-16 px-4 max-w-7xl mx-auto">
      <div class="text-center space-y-8 max-w-4xl mx-auto">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-bold uppercase tracking-widest animate-fade-in">
          🚀 O Futuro do Trabalho em Angola
        </div>
        
        <h1 class="text-4xl lg:text-7xl font-extrabold text-white leading-tight">
          Conecte Talento a <span class="text-gradient">Oportunidades</span> Digitais
        </h1>
        
        <p class="text-lg lg:text-xl text-surface-400 max-w-2xl mx-auto leading-relaxed">
          A plataforma que transforma como freelancers e empresas se encontram. Simples, rápido e focado no crescimento de Angola.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <NuxtLink to="/auth/register" class="btn-accent btn-lg w-full sm:w-auto px-12 group">
            Começar Agora
            <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5-5 5M18 12H6" /></svg>
          </NuxtLink>
          <NuxtLink to="/projects" class="btn-secondary btn-lg w-full sm:w-auto px-12 bg-surface-800">
            Explorar Jobs
          </NuxtLink>
        </div>
      </div>

      <!-- How It Works Section -->
      <div class="mt-28 space-y-12">
        <div class="text-center">
          <h2 class="text-3xl font-bold text-white">Como Funciona</h2>
          <p class="text-surface-400 mt-2 max-w-lg mx-auto">Três passos para começar a trabalhar ou contratar em Angola</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="(step, i) in howItWorks" :key="i" class="card p-8 text-center space-y-4 border-surface-700/50 hover-lift">
            <div class="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center text-2xl font-bold" :class="step.bgClass">
              {{ step.icon }}
            </div>
            <h3 class="text-lg font-bold text-white">{{ step.title }}</h3>
            <p class="text-sm text-surface-400 leading-relaxed">{{ step.description }}</p>
          </div>
        </div>
      </div>

      <!-- Categories Section -->
      <div class="mt-24 space-y-12">
        <div class="flex items-center justify-between">
          <h2 class="text-2xl font-bold text-white">Categorias em destaque</h2>
          <NuxtLink to="/projects" class="text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors">Ver todas</NuxtLink>
        </div>

        <LoadingSpinner v-if="loadingCategories" />
        <div v-else-if="categories.length" class="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
          <NuxtLink v-for="cat in categories" :key="cat.id" :to="`/projects?categoryId=${cat.id}`" class="card p-6 flex flex-col items-center justify-center gap-4 hover-lift group border-surface-700/50">
            <div class="w-12 h-12 rounded-2xl bg-surface-900 flex items-center justify-center text-primary-400 group-hover:bg-primary-600 transition-all duration-300 group-hover:text-white">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </div>
            <span class="font-bold text-white text-sm text-center">{{ cat.name }}</span>
          </NuxtLink>
        </div>
        <div v-else class="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
          <NuxtLink v-for="cat in fallbackCategories" :key="cat.name" to="/projects" class="card p-6 flex flex-col items-center justify-center gap-4 hover-lift group border-surface-700/50">
            <div class="w-12 h-12 rounded-2xl bg-surface-900 flex items-center justify-center text-primary-400 group-hover:bg-primary-600 transition-all duration-300 group-hover:text-white">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" v-html="cat.icon"></svg>
            </div>
            <span class="font-bold text-white text-sm text-center">{{ cat.name }}</span>
          </NuxtLink>
        </div>
      </div>

      <!-- Stats Section -->
      <div class="mt-24 mb-12">
        <div class="card p-10 bg-gradient-to-r from-primary-600/10 to-accent-600/10 border-primary-500/20">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div v-for="stat in platformStats" :key="stat.label" class="space-y-2">
              <p class="text-3xl lg:text-4xl font-extrabold text-white">{{ stat.value }}</p>
              <p class="text-sm text-surface-400 font-medium">{{ stat.label }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' });

const api = useApi();
const categories = ref<any[]>([]);
const loadingCategories = ref(true);

const howItWorks = [
  {
    icon: '📝',
    title: 'Crie a sua Conta',
    description: 'Registe-se gratuitamente como freelancer ou cliente em menos de 2 minutos.',
    bgClass: 'bg-primary-600/20 text-primary-400',
  },
  {
    icon: '🔍',
    title: 'Encontre Oportunidades',
    description: 'Publique projectos ou candidate-se a trabalhos que correspondem às suas habilidades.',
    bgClass: 'bg-accent-600/20 text-accent-400',
  },
  {
    icon: '🤝',
    title: 'Trabalhe e Cresça',
    description: 'Conecte-se, entregue projectos com qualidade e construa a sua reputação em Angola.',
    bgClass: 'bg-success/20 text-success',
  },
];

const platformStats = [
  { value: '500+', label: 'Freelancers Activos' },
  { value: '200+', label: 'Projectos Publicados' },
  { value: '50+', label: 'Categorias' },
  { value: '98%', label: 'Satisfação' },
];

const fallbackCategories = [
  { name: 'Desenvolvimento', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />' },
  { name: 'Design Gráfico', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />' },
  { name: 'Marketing', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />' },
  { name: 'Escrita', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />' },
  { name: 'Gestão', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />' }
];

onMounted(async () => {
  try {
    const res = await api.get('/category', { limit: 10 });
    categories.value = res.data ?? res ?? [];
  } catch { /* noop */ }
  finally { loadingCategories.value = false; }
});
</script>
