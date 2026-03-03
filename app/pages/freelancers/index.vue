<template>
  <div class="max-w-7xl mx-auto space-y-8">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-surface-800 pb-6">
      <div>
        <h1 class="text-3xl font-bold text-white tracking-tight">Freelancers</h1>
        <p class="text-surface-400 mt-1">Encontre os melhores profissionais em Angola</p>
      </div>
    </div>

    <!-- Search / Filters -->
    <div class="flex flex-col sm:flex-row gap-4">
      <div class="flex-1 relative group">
        <span class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-surface-500 group-focus-within:text-primary-400">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </span>
        <input 
          v-model="search"
          type="text" 
          placeholder="Pesquisar por nome ou email..." 
          class="w-full bg-surface-800 border border-surface-700 text-white text-sm rounded-lg py-2.5 pl-10 pr-4 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all"
          @input="debouncedSearch"
        >
      </div>
    </div>

    <!-- Users Grid -->
    <LoadingSpinner v-if="loading" text="Buscando freelancers..." />
    
    <div v-else-if="filteredUsers.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <NuxtLink 
        v-for="u in filteredUsers" 
        :key="u.id" 
        :to="`/profile/user/${u.id}`" 
        class="card p-6 hover:border-primary-500/50 transition-all duration-300 group hover-lift"
      >
        <div class="flex items-start gap-4">
          <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
            {{ (u.firstname?.[0] ?? '') + (u.lastname?.[0] ?? '') }}
          </div>
          <div class="flex-1 min-w-0">
            <h3 class="font-bold text-white group-hover:text-primary-400 transition-colors">{{ u.firstname }} {{ u.lastname }}</h3>
            <p class="text-xs text-surface-400 truncate">{{ u.email }}</p>
            <div class="flex items-center gap-2 mt-2">
              <span 
                :class="[
                  'px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest border',
                  u.role === 'freelancer' 
                    ? 'bg-success/10 border-success/20 text-success' 
                    : 'bg-primary-500/10 border-primary-500/20 text-primary-400'
                ]"
              >
                {{ u.role === 'freelancer' ? 'Freelancer' : 'Cliente' }}
              </span>
            </div>
          </div>
        </div>
        
        <div class="mt-4 pt-3 border-t border-surface-700/50 flex items-center justify-between text-xs">
          <span class="text-surface-500">Clique para ver o perfil</span>
          <svg class="w-4 h-4 text-surface-500 group-hover:text-primary-400 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
        </div>
      </NuxtLink>
    </div>
    
    <EmptyState v-else title="Nenhum utilizador encontrado" description="Tente ajustar a sua pesquisa." />

    <!-- Pagination -->
    <div v-if="totalPages > 1" class="flex items-center justify-center gap-4 pt-4">
      <button class="btn-secondary btn-sm px-4" :disabled="page <= 1" @click="page--; fetchUsers()">Anterior</button>
      <div class="flex items-center gap-2">
        <span class="w-8 h-8 rounded-lg bg-primary-600/10 text-primary-400 flex items-center justify-center font-bold text-sm">{{ page }}</span>
        <span class="text-sm text-surface-500">de {{ totalPages }}</span>
      </div>
      <button class="btn-secondary btn-sm px-4" :disabled="page >= totalPages" @click="page++; fetchUsers()">Seguinte</button>
    </div>
  </div>
</template>

<script setup lang="ts">
const api = useApi();

const loading = ref(true);
const users = ref<any[]>([]);
const search = ref("");
const page = ref(1);
const totalPages = ref(1);
let searchTimeout: ReturnType<typeof setTimeout> | null = null;

const fetchUsers = async () => {
  loading.value = true;
  try {
    const res = await api.get("/user", {
      page: page.value,
      limit: 12,
    });
    users.value = res.data ?? res ?? [];
    totalPages.value = (res.meta?.totalPages ?? Math.ceil((res.total ?? users.value.length) / 12)) || 1;
  } catch (e) {
    console.error(e);
  } finally {
    loading.value = false;
  }
};

const debouncedSearch = () => {
  if (searchTimeout) clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    page.value = 1;
    fetchUsers();
  }, 400);
};

// Client-side filtering (since the API may not support search on user endpoint)
const filteredUsers = computed(() => {
  if (!search.value.trim()) return users.value;
  const q = search.value.toLowerCase();
  return users.value.filter(u => 
    `${u.firstname} ${u.lastname}`.toLowerCase().includes(q) ||
    u.email?.toLowerCase().includes(q)
  );
});

// Override users display with filtered when search is active
watch(search, () => {
  // Client-side filter - re-render
});

onMounted(fetchUsers);
</script>
