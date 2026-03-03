<template>
  <div class="card p-5 flex flex-col gap-3">
    <div class="flex items-start justify-between gap-2">
      <div class="flex-1 min-w-0">
        <NuxtLink 
          v-if="proposal.freelancer?.id"
          :to="`/profile/user/${proposal.freelancer.id}`" 
          class="font-semibold text-white text-sm hover:text-primary-400 transition-colors"
        >
          {{ proposal.freelancer?.firstname }} {{ proposal.freelancer?.lastname }}
        </NuxtLink>
        <p v-else class="font-semibold text-white text-sm">{{ proposal.freelancer?.firstname }} {{ proposal.freelancer?.lastname }}</p>
        <p class="text-xs text-surface-400">{{ proposal.freelancer?.email }}</p>
      </div>
      <StatusBadge :status="proposal.status" />
    </div>

    <p class="text-sm text-surface-300 line-clamp-3">{{ proposal.coverLetter }}</p>

    <div class="flex items-center gap-4 text-sm">
      <div class="flex items-center gap-1 text-success font-semibold">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        {{ formatKwanza(proposal.proposedPrice) }}
      </div>
      <div class="flex items-center gap-1 text-surface-400">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        {{ proposal.deliveryDays }} dias
      </div>
      <NuxtLink 
        v-if="proposal.freelancer?.id" 
        :to="`/profile/user/${proposal.freelancer.id}`"
        class="ml-auto text-xs text-primary-400 hover:text-primary-300 transition-colors font-medium"
      >
        Ver Perfil →
      </NuxtLink>
    </div>

    <div v-if="showActions && proposal.status === 'pending'" class="flex items-center gap-2 pt-2 border-t border-surface-700">
      <button class="btn-primary btn-sm flex-1" @click="$emit('accept', proposal.id)">✓ Aceitar</button>
      <button class="btn-danger btn-sm flex-1" @click="$emit('reject', proposal.id)">✗ Rejeitar</button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ proposal: any; showActions?: boolean }>();
defineEmits<{ accept: [id: string]; reject: [id: string] }>();

const formatKwanza = (v: number) =>
  new Intl.NumberFormat("pt-AO", { style: "currency", currency: "AOA", maximumFractionDigits: 0 }).format(v);
</script>
