<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-surface-800/90 backdrop-blur-md border-b border-surface-700 h-16">
    <div class="h-full max-w-[1920px] mx-auto px-4 flex items-center gap-4 lg:gap-8">
      <!-- Logo -->
      <NuxtLink to="/projects" class="flex items-center gap-2 flex-shrink-0">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
          <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0H8m8 0a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2z" />
          </svg>
        </div>
        <span class="font-bold text-white text-lg hidden sm:block">Bom de Freela</span>
      </NuxtLink>

      <!-- Categories Dropdown (Udemy style) -->
      <div class="hidden md:block relative group">
        <button class="text-sm font-medium text-surface-300 hover:text-white flex items-center gap-1 py-4">
          Categorias
          <svg class="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <div class="absolute top-full left-0 w-56 bg-surface-800 border border-surface-700 rounded-b-lg shadow-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 py-2">
          <NuxtLink 
            v-for="cat in categories" 
            :key="cat.id" 
            :to="`/projects?categoryId=${cat.id}`"
            class="block px-4 py-2 text-sm text-surface-300 hover:bg-surface-700 hover:text-white"
          >
            {{ cat.name }}
          </NuxtLink>
          <div v-if="!categories.length" class="px-4 py-2 text-xs text-surface-500 italic">Nenhuma categoria</div>
        </div>
      </div>

      <!-- Navigation Links -->
      <nav class="hidden lg:flex items-center gap-6">
        <NuxtLink 
          :to="authStore.isClient ? '/freelancers' : '/projects'" 
          class="text-sm font-medium text-surface-300 hover:text-white transition-colors"
          active-class="text-primary-400 font-bold"
        >
          {{ authStore.isClient ? 'Explorar Freelancers' : 'Buscar Jobs' }}
        </NuxtLink>
        <NuxtLink 
          v-if="authStore.isClient" 
          to="/projects/my" 
          class="text-sm font-medium text-surface-300 hover:text-white transition-colors"
          active-class="text-primary-400 font-bold"
        >
          Meus Projectos
        </NuxtLink>
        <NuxtLink 
          v-if="authStore.isFreelancer" 
          to="/proposals/my" 
          class="text-sm font-medium text-surface-300 hover:text-white transition-colors"
          active-class="text-primary-400 font-bold"
        >
          Minhas Propostas
        </NuxtLink>
        <NuxtLink 
          to="/contracts" 
          class="text-sm font-medium text-surface-300 hover:text-white transition-colors"
          active-class="text-primary-400 font-bold"
        >
          Contratos
        </NuxtLink>
      </nav>

      <!-- Search Bar -->
      <div class="flex-1 max-w-xl hidden sm:block">
        <form @submit.prevent="handleSearch" class="relative group">
          <span class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-surface-500 group-focus-within:text-primary-400">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Pesquisar por projectos ou habilidades..." 
            class="w-full bg-surface-900/50 border border-surface-700/50 text-white text-sm rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-1 focus:ring-primary-500/50 transition-all focus:bg-surface-900"
          >
        </form>
      </div>

      <!-- User Actions -->
      <div class="flex items-center gap-3 lg:gap-4 ml-auto">
        <NuxtLink 
          v-if="authStore.isClient"
          to="/projects/create" 
          class="hidden lg:flex btn-primary btn-sm px-4"
        >
          Publicar Projecto
        </NuxtLink>

        <div class="flex items-center gap-2 border-l border-surface-700 pl-4 lg:pl-6">
          <!-- Mobile menu toggle -->
          <button @click="mobileMenuOpen = !mobileMenuOpen" class="lg:hidden p-2 text-surface-400 hover:text-white rounded-lg hover:bg-surface-700">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- User Avatar Dropdown -->
          <div class="relative group">
            <button class="flex items-center gap-2 p-1 rounded-full hover:bg-surface-700 transition-colors">
              <div class="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xs font-bold">
                {{ authStore.initials }}
              </div>
              <svg class="w-4 h-4 text-surface-400 hidden lg:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            <div class="absolute top-full right-0 mt-2 w-56 bg-surface-800 border border-surface-700 rounded-lg shadow-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 py-2">
              <div class="px-4 py-3 border-b border-surface-700">
                <p class="text-sm font-semibold text-white">{{ authStore.fullName }}</p>
                <p class="text-xs text-surface-400 truncate">{{ authStore.user?.email }}</p>
              </div>
              <NuxtLink 
                :to="authStore.isFreelancer ? '/proposals/my' : '/projects/my'" 
                class="block px-4 py-2 text-sm text-surface-300 hover:bg-surface-700 hover:text-white"
              >
                {{ authStore.isFreelancer ? 'Minhas Propostas' : 'Meus Projectos' }}
              </NuxtLink>
              <NuxtLink :to="authStore.isFreelancer ? '/profile/freelancer' : '/profile/client'" class="block px-4 py-2 text-sm text-surface-300 hover:bg-surface-700 hover:text-white">Perfil</NuxtLink>
              <NuxtLink to="/contracts" class="block px-4 py-2 text-sm text-surface-300 hover:bg-surface-700 hover:text-white">Meus Contratos</NuxtLink>
              <div class="border-t border-surface-700 mt-2 pt-2">
                <button @click="authStore.logout()" class="w-full text-left px-4 py-2 text-sm text-danger hover:bg-danger/10">Sair</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <Transition name="slide-down">
      <div v-if="mobileMenuOpen" class="lg:hidden absolute top-full left-0 right-0 bg-surface-800 border-b border-surface-700 shadow-2xl">
        <!-- Mobile Search -->
        <div class="p-4 border-b border-surface-700">
          <form @submit.prevent="handleSearch" class="relative">
            <span class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-surface-500">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input 
              v-model="searchQuery"
              type="text" 
              placeholder="Pesquisar projectos..." 
              class="w-full bg-surface-900 border border-surface-700 text-white text-sm rounded-lg py-2.5 pl-10 pr-4 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
          </form>
        </div>

        <!-- Mobile Nav Links -->
        <nav class="p-4 space-y-1">
          <NuxtLink 
            :to="authStore.isClient ? '/freelancers' : '/projects'" 
            class="block px-4 py-3 rounded-lg text-sm font-medium text-surface-300 hover:bg-surface-700 hover:text-white transition-colors"
            @click="mobileMenuOpen = false"
          >
            {{ authStore.isClient ? 'Explorar Freelancers' : 'Buscar Jobs' }}
          </NuxtLink>
          <NuxtLink 
            v-if="authStore.isClient" 
            to="/projects/my" 
            class="block px-4 py-3 rounded-lg text-sm font-medium text-surface-300 hover:bg-surface-700 hover:text-white transition-colors"
            @click="mobileMenuOpen = false"
          >
            Meus Projectos
          </NuxtLink>
          <NuxtLink 
            v-if="authStore.isClient" 
            to="/projects/create" 
            class="block px-4 py-3 rounded-lg text-sm font-medium text-accent-400 hover:bg-accent-600/10 transition-colors"
            @click="mobileMenuOpen = false"
          >
            + Publicar Projecto
          </NuxtLink>
          <NuxtLink 
            v-if="authStore.isFreelancer" 
            to="/proposals/my" 
            class="block px-4 py-3 rounded-lg text-sm font-medium text-surface-300 hover:bg-surface-700 hover:text-white transition-colors"
            @click="mobileMenuOpen = false"
          >
            Minhas Propostas
          </NuxtLink>
          <NuxtLink 
            to="/contracts" 
            class="block px-4 py-3 rounded-lg text-sm font-medium text-surface-300 hover:bg-surface-700 hover:text-white transition-colors"
            @click="mobileMenuOpen = false"
          >
            Contratos
          </NuxtLink>
          <NuxtLink 
            :to="authStore.isFreelancer ? '/profile/freelancer' : '/profile/client'" 
            class="block px-4 py-3 rounded-lg text-sm font-medium text-surface-300 hover:bg-surface-700 hover:text-white transition-colors"
            @click="mobileMenuOpen = false"
          >
            Perfil
          </NuxtLink>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const authStore = useAuthStore();
const api = useApi();
const router = useRouter();

const categories = ref<any[]>([]);
const searchQuery = ref("");
const mobileMenuOpen = ref(false);

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    navigateTo(`/projects?search=${encodeURIComponent(searchQuery.value.trim())}`);
    mobileMenuOpen.value = false;
  }
};

// Close mobile menu on route change
watch(() => router.currentRoute.value.path, () => {
  mobileMenuOpen.value = false;
});

onMounted(async () => {
  try {
    const res = await api.get('/category');
    categories.value = res.data ?? res.items ?? res ?? [];
  } catch (e) {
    console.error('Falha ao carregar categorias:', e);
  }
});
</script>
