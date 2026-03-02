<template>
  <div class="flex flex-col lg:flex-row gap-8">
    <!-- Sidebar Filters (Visible for Freelancers looking for work) -->
    <SidebarFilters v-if="authStore.isFreelancer" class="hidden lg:block sticky top-24" />

    <!-- Main Content Area -->
    <div class="flex-1 space-y-8">
      <!-- Freelancer View: Refined Project Discovery -->
      <section v-if="authStore.isFreelancer" class="space-y-6">
        <div class="flex items-center justify-between border-b border-surface-800 pb-4">
          <div>
            <h1 class="text-2xl font-bold text-white tracking-tight">Explorar Projectos</h1>
            <p class="text-sm text-surface-400">Encontre a sua próxima oportunidade em Angola</p>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs text-surface-500">Ordenar por:</span>
            <select class="bg-surface-800 border-none text-xs text-surface-300 rounded px-2 py-1 focus:ring-1 focus:ring-primary-500">
              <option>Mais recentes</option>
              <option>Maior orçamento</option>
            </select>
          </div>
        </div>

        <LoadingSpinner v-if="loadingProjects" text="Carregando projectos..." />
        <div v-else-if="recentProjects.length" class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ProjectCard v-for="p in recentProjects" :key="p.id" :project="p" />
        </div>
        <EmptyState v-else title="Nenhum projecto encontrado" description="Tente ajustar os seus filtros para ver mais resultados." />
      </section>

      <!-- Client View: Project Management -->
      <section v-if="authStore.isClient" class="space-y-6">
        <div class="flex items-center justify-between border-b border-surface-800 pb-4">
          <div>
            <h1 class="text-2xl font-bold text-white tracking-tight">Meus Projectos Publicados</h1>
            <p class="text-sm text-surface-400">Gerencie as suas publicações e propostas recebidas</p>
          </div>
          <NuxtLink to="/projects/create" class="btn-primary btn-sm px-4">Novo Projecto</NuxtLink>
        </div>

        <LoadingSpinner v-if="loadingProjects" text="Carregando as suas publicações..." />
        <div v-else-if="recentProjects.length" class="space-y-4">
          <div v-for="p in recentProjects" :key="p.id" class="card p-4 flex items-center justify-between hover:border-surface-600 transition-colors">
            <div class="flex flex-col gap-1">
              <h3 class="font-bold text-white">{{ p.title }}</h3>
              <div class="flex items-center gap-3 text-xs text-surface-400">
                <span>{{ formatKwanza(p.budget) }}</span>
                <span class="w-1 h-1 bg-surface-700 rounded-full"></span>
                <span>{{ p.proposals_count || 0 }} Propostas</span>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <StatusBadge :status="p.status" />
              <NuxtLink :to="`/projects/${p.id}`" class="text-primary-400 hover:text-primary-300 text-sm font-medium">Gerir</NuxtLink>
            </div>
          </div>
        </div>
        <EmptyState v-else title="Nenhum projecto publicado" description="Publique o seu primeiro projecto para encontrar talentos." />
      </section>
      
      <!-- Shared section (optional, like active contracts or messages) -->
    </div>
  </div>
</template>

<script setup lang="ts">
const authStore = useAuthStore();
const api = useApi();

const loadingProjects = ref(true);
const recentProjects = ref<any[]>([]);

const formatKwanza = (v: number) =>
  new Intl.NumberFormat("pt-AO", { style: "currency", currency: "AOA", maximumFractionDigits: 0 }).format(v);

onMounted(async () => {
  try {
    const projectsRes = authStore.isClient
      ? await api.get("/project/my", { limit: 10 })
      : await api.get("/project", { limit: 10 });
    
    recentProjects.value = projectsRes.data ?? projectsRes ?? [];
  } catch (e) {
    console.error(e);
  } finally {
    loadingProjects.value = false;
  }
});
</script>
