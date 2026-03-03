<template>
  <div class="card p-5 flex flex-col hover:border-primary-500/50 transition-all duration-300 group relative">
    <!-- Top Row: Category & Status -->
    <div class="flex items-center justify-between mb-3">
      <span class="text-[10px] font-bold text-primary-500 uppercase tracking-widest bg-primary-500/10 px-2 py-0.5 rounded leading-none">
        {{ project.category?.name ?? "Geral" }}
      </span>
      <StatusBadge :status="project.status" class="scale-90 origin-right" />
    </div>

    <!-- Title & Client info -->
    <div class="space-y-2 mb-4">
      <NuxtLink :to="`/projects/${project.id}`" class="block">
        <h3 class="font-bold text-white text-lg group-hover:text-primary-400 transition-colors line-clamp-1 leading-tight">
          {{ project.title }}
        </h3>
      </NuxtLink>
      
      <div class="flex items-center gap-2 text-xs text-surface-400">
        <span class="font-medium text-surface-300">{{ project.client?.firstname ? `${project.client.firstname} ${project.client.lastname}` : 'Cliente' }}</span>
        <span class="w-1 h-1 bg-surface-600 rounded-full"></span>
        <div class="flex items-center gap-1">
          <span class="text-sm">🇦🇴</span>
          <span>Angola</span>
        </div>
      </div>
    </div>

    <!-- Description -->
    <p class="text-sm text-surface-400 line-clamp-2 leading-relaxed mb-4">
      {{ project.description }}
    </p>

    <!-- Skills Tags -->
    <div v-if="project.skills" class="flex flex-wrap gap-1.5 mb-6">
      <span
        v-for="skill in project.skills.split(',').slice(0, 4)"
        :key="skill"
        class="px-2 py-0.5 rounded-md bg-surface-900 border border-surface-700 text-surface-300 text-[10px] font-medium"
      >
        {{ skill.trim() }}
      </span>
    </div>

    <!-- Bottom Row: Budget & Action -->
    <div class="mt-auto pt-4 border-t border-surface-700/50 flex items-center justify-between">
      <div class="flex flex-col">
        <span class="text-[10px] text-surface-500 uppercase font-bold tracking-tighter leading-none mb-1">Orçamento</span>
        <span class="text-lg font-bold text-success leading-none">{{ formatKwanza(project.budget) }}</span>
      </div>

      <NuxtLink :to="`/projects/${project.id}`" class="btn-primary btn-sm px-6 rounded-lg font-bold group-hover:bg-primary-500 transition-all">
        Fazer Proposta
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  project: {
    id: string;
    title: string;
    description: string;
    budget: number;
    deadline?: string;
    status: string;
    skills?: string;
    category?: { name: string };
    client?: { firstname: string; lastname: string };
  };
}>();

const formatKwanza = (v: number) =>
  new Intl.NumberFormat("pt-AO", { style: "currency", currency: "AOA", maximumFractionDigits: 0 }).format(v);

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("pt-PT", { day: "2-digit", month: "short", year: "numeric" });
</script>
