<template>
  <div class="flex flex-col lg:flex-row gap-8">
    <!-- Sidebar Filters (Workana Style) -->
    <SidebarFilters v-model="filters" class="hidden lg:block sticky top-24 h-fit" />

    <!-- Main Content -->
    <div class="flex-1 space-y-8">
      <!-- Header Area -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-surface-800 pb-6">
        <div>
          <h1 class="text-3xl font-bold text-white tracking-tight">Oportunidades</h1>
          <p class="text-surface-400 mt-1">Explore os projectos mais recentes em Angola</p>
        </div>
        <div class="flex items-center gap-3">
            <span class="text-xs text-surface-500">Ordenar por:</span>
            <select class="bg-surface-800 border-surface-700 text-xs text-surface-300 rounded-lg px-3 py-2 focus:ring-1 focus:ring-primary-500">
              <option>Mais recentes</option>
              <option>Maior orçamento</option>
              <option>Menos propostas</option>
            </select>
        </div>
      </div>

      <!-- Mobile filters toggle -->
      <div class="lg:hidden">
        <button @click="showMobileFilters = !showMobileFilters" class="btn-secondary btn-sm w-full flex items-center justify-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
          {{ showMobileFilters ? 'Esconder Filtros' : 'Mostrar Filtros' }}
        </button>
        <div v-if="showMobileFilters" class="mt-4">
          <SidebarFilters v-model="filters" />
        </div>
      </div>

      <!-- Projects Grid -->
      <LoadingSpinner v-if="loading" text="Buscando projectos..." />
      <div v-else-if="projects.length" class="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <ProjectCard v-for="p in projects" :key="p.id" :project="p" />
      </div>
      <EmptyState v-else title="Nenhum projecto encontrado" description="Tente ajustar os seus filtros para ver mais resultados." />

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="flex items-center justify-center gap-4 pt-8">
        <button class="btn-secondary btn-sm px-4" :disabled="page <= 1" @click="page--">
          Anterior
        </button>
        <div class="flex items-center gap-2">
            <span class="w-8 h-8 rounded-lg bg-primary-600/10 text-primary-400 flex items-center justify-center font-bold text-sm">{{ page }}</span>
            <span class="text-sm text-surface-500">de {{ totalPages }}</span>
        </div>
        <button class="btn-secondary btn-sm px-4" :disabled="page >= totalPages" @click="page++">
          Seguinte
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const api = useApi();
const route = useRoute();

const loading = ref(true);
const projects = ref<any[]>([]);
const page = ref(1);
const totalPages = ref(1);
const showMobileFilters = ref(false);

const filters = reactive({
  search: (route.query.search as string) || "",
  categoryId: (route.query.categoryId as string) || "",
  status: "",
  minBudget: undefined as number | undefined,
  maxBudget: undefined as number | undefined,
});

const fetchProjects = async () => {
  loading.value = true;
  try {
    const res = await api.get("/project", {
      page: page.value,
      limit: 12,
      ...filters,
    });
    projects.value = res.data ?? res ?? [];
    totalPages.value = (res.meta?.totalPages ?? Math.ceil((res.total ?? projects.value.length) / 12)) || 1;
  } catch (e) { console.error(e); }
  finally { loading.value = false; }
};

watch([filters, page], () => fetchProjects(), { deep: true });

// Watch route query for search bar integration
watch(() => route.query, (newQuery) => {
  if (newQuery.search !== undefined) {
    filters.search = newQuery.search as string;
  }
  if (newQuery.categoryId !== undefined) {
    filters.categoryId = newQuery.categoryId as string;
  }
});

onMounted(fetchProjects);
</script>
