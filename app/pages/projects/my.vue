<template>
  <div class="max-w-5xl mx-auto space-y-8">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-surface-800 pb-6">
      <div>
        <h1 class="text-3xl font-bold text-white tracking-tight">Os Meus Projectos</h1>
        <p class="text-surface-400 mt-1">Gerencie as suas publicações e contratações</p>
      </div>
      <NuxtLink to="/projects/create" class="btn-primary px-6">
        Publicar Novo Projecto
      </NuxtLink>
    </div>

    <LoadingSpinner v-if="loading" text="Carregando os seus projectos..." />
    
    <div v-else-if="projects.length" class="space-y-4">
      <div v-for="p in projects" :key="p.id" class="card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-surface-600 transition-all group">
        <div class="space-y-2">
            <div class="flex items-center gap-3">
                <h3 class="text-lg font-bold text-white group-hover:text-primary-400 transition-colors">{{ p.title }}</h3>
                <StatusBadge :status="p.status" />
            </div>
            <div class="flex items-center gap-4 text-xs text-surface-500">
                <span class="flex items-center gap-1">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Publicado em {{ formatDate(p.createdAt) }}
                </span>
                <span class="flex items-center gap-1">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                    {{ p.proposals_count || 0 }} Propostas
                </span>
            </div>
        </div>
        
        <div class="flex items-center gap-3">
            <NuxtLink :to="`/projects/${p.id}`" class="btn-secondary btn-sm px-4">Ver Detalhes</NuxtLink>
            <NuxtLink :to="`/projects/${p.id}`" class="btn-primary btn-sm px-4">Gerir Propostas</NuxtLink>
        </div>
      </div>
    </div>

    <EmptyState v-else title="Nenhum projecto publicado" description="Comece por publicar o seu primeiro job para encontrar freelancers talentosos em Angola.">
      <template #action>
        <NuxtLink to="/projects/create" class="btn-primary px-8">Publicar Primeiro Projecto</NuxtLink>
      </template>
    </EmptyState>
  </div>
</template>

<script setup lang="ts">
const api = useApi();
const loading = ref(true);
const projects = ref<any[]>([]);

const formatDate = (d: string) => d ? new Date(d).toLocaleDateString('pt-AO') : '---';

onMounted(async () => {
  try {
    const res = await api.get("/project/my", { limit: 50 });
    projects.value = res.data ?? res ?? [];
  } catch (e) { console.error(e); }
  finally { loading.value = false; }
});
</script>
