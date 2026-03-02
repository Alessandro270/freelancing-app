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

      <!-- Discovery Preview (Udemy/Social style) -->
      <div class="mt-24 space-y-12">
        <div class="flex items-center justify-between">
          <h2 class="text-2xl font-bold text-white">Categorias em destaque</h2>
          <NuxtLink to="/projects" class="text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors">Ver todas</NuxtLink>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
          <NuxtLink v-for="cat in categories" :key="cat.name" to="/projects" class="card p-6 flex flex-col items-center justify-center gap-4 hover-lift group border-surface-700/50">
            <div class="w-12 h-12 rounded-2xl bg-surface-900 flex items-center justify-center text-primary-400 group-hover:bg-primary-600 transition-all duration-300 group-hover:text-white">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" v-html="cat.icon"></svg>
            </div>
            <span class="font-bold text-white text-sm text-center">{{ cat.name }}</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' });

const categories = [
  { name: 'Desenvolvimento', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />' },
  { name: 'Design Gráfico', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />' },
  { name: 'Marketing', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />' },
  { name: 'Escrita', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />' },
  { name: 'Gestão', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />' }
];
</script>
