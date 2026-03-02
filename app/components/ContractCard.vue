<template>
  <NuxtLink :to="`/contracts/${contract.id}`" class="card p-5 flex flex-col gap-3 hover-lift block group">
    <div class="flex items-start justify-between gap-2">
      <div class="flex-1 min-w-0">
        <h3 class="font-semibold text-white group-hover:text-primary-400 transition-colors line-clamp-1">
          {{ contract.project?.title ?? 'Contrato' }}
        </h3>
        <p class="text-xs text-surface-400 mt-0.5">Criado {{ formatDate(contract.createdAt) }}</p>
      </div>
      <StatusBadge :status="contract.status" />
    </div>

    <div class="flex items-center gap-4 text-sm">
      <div class="flex items-center gap-1.5 text-surface-300">
        <svg class="w-4 h-4 text-surface-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
        <span>Cliente: {{ contract.client?.firstname }} {{ contract.client?.lastname }}</span>
      </div>
    </div>
    <div class="flex items-center gap-4 text-sm">
      <div class="flex items-center gap-1.5 text-surface-300">
        <svg class="w-4 h-4 text-surface-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0" /></svg>
        <span>Freelancer: {{ contract.freelancer?.firstname }} {{ contract.freelancer?.lastname }}</span>
      </div>
    </div>

    <div class="flex items-center justify-between pt-2 border-t border-surface-700">
      <div class="flex items-center gap-1 text-success font-semibold text-sm">
        {{ formatKwanza(contract.agreedPrice) }}
      </div>
      <div class="flex items-center gap-1 text-xs text-surface-400">
        {{ contract.agreedDeliveryDays }} dias de entrega
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{ contract: any }>();

const formatKwanza = (v: number) =>
  new Intl.NumberFormat("pt-AO", { style: "currency", currency: "AOA", maximumFractionDigits: 0 }).format(v);
const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("pt-PT", { day: "2-digit", month: "short", year: "numeric" });
</script>
