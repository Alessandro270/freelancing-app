<template>
  <div class="min-h-screen flex items-center justify-center p-4" style="background: radial-gradient(ellipse 80% 80% at 50% 0%, rgba(37,99,235,0.2), transparent);">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-4">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0H8m8 0a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2z" />
          </svg>
        </div>
        <h1 class="text-2xl font-bold text-white">Bom de Freela</h1>
        <p class="text-surface-400 text-sm mt-1">Plataforma de Freelancing para Angola</p>
      </div>

      <slot />
    </div>
  </div>
</template>
