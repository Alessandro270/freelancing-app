<template>
  <div class="min-h-screen bg-surface-900 flex flex-col pt-16">
    <!-- Top Navigation (Udemy Style) -->
    <TopHeader />

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col">
      <!-- Content -->
      <main class="flex-1">
        <div :class="[isDiscoveryPage ? 'max-w-[1920px] mx-auto px-4 lg:px-8 py-8' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8']">
          <slot />
        </div>
      </main>

      <!-- Footer (Minimal) -->
      <footer class="border-t border-surface-800 bg-surface-800/30 py-8 mt-auto">
        <div class="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div class="flex items-center gap-2">
            <span class="font-bold text-white uppercase tracking-tighter">Bom de Freela</span>
            <span class="text-surface-500 text-xs text-balance">© 2026 Plataforma de Freelancing Angola.</span>
          </div>
          <div class="flex items-center gap-6 text-sm text-surface-400">
            <NuxtLink to="/terms" class="hover:text-white transition-colors">Termos</NuxtLink>
            <NuxtLink to="/privacy" class="hover:text-white transition-colors">Privacidade</NuxtLink>
            <NuxtLink to="/help" class="hover:text-white transition-colors">Ajuda</NuxtLink>
          </div>
        </div>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();

// Define pages that use the two-column discovery layout (Workana style)
const isDiscoveryPage = computed(() => {
  const discoveryPaths = ['/projects', '/freelancers'];
  return discoveryPaths.includes(route.path) || route.path === '/dashboard';
});
</script>
