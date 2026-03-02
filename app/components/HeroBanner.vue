<template>
  <div class="relative overflow-hidden rounded-3xl bg-surface-800 border border-surface-700">
    <!-- Background Accents -->
    <div class="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-600/20 to-transparent pointer-events-none"></div>
    <div class="absolute -bottom-24 -left-24 w-64 h-64 bg-accent-600/10 rounded-full blur-3xl pointer-events-none"></div>

    <div class="relative px-8 py-10 lg:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
      <div class="max-w-2xl space-y-4">
        <h1 class="text-3xl lg:text-4xl font-bold text-white">
          <span v-if="authStore.isAuthenticated">
            Pronto para o próximo projeto, <span class="text-gradient">{{ authStore.user?.firstname }}</span>?
          </span>
          <span v-else>
            Conecte seu talento com o <span class="text-gradient">mundo</span>
          </span>
        </h1>
        <p class="text-surface-400 text-lg lg:max-w-md">
          Encontre os melhores freelancers e projetos em Angola. Uma rede social focada em resultados e crescimento profissional.
        </p>
        
        <div class="flex flex-wrap gap-4 pt-4">
          <NuxtLink 
            v-if="authStore.isFreelancer || !authStore.isAuthenticated" 
            to="/projects" 
            class="btn-accent px-8"
          >
            Explorar Jobs
          </NuxtLink>
          <NuxtLink 
            v-if="authStore.isClient || !authStore.isAuthenticated" 
            to="/projects/create" 
            class="btn-secondary px-8 bg-surface-700"
          >
            Publicar Projecto
          </NuxtLink>
        </div>
      </div>

      <!-- Quick Stats / Widget Area -->
      <div class="hidden xl:flex items-center gap-6">
        <div class="card p-4 flex flex-col items-center justify-center min-w-[140px] border-surface-600/50">
          <span class="text-2xl font-bold text-white">12</span>
          <span class="text-xs text-surface-400">Projetos Ativos</span>
        </div>
        <div class="card p-4 flex flex-col items-center justify-center min-w-[140px] border-surface-600/50">
          <span class="text-2xl font-bold text-white">4.9</span>
          <span class="text-xs text-surface-400">Rating Médio</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const authStore = useAuthStore();
</script>
