<template>
  <span :class="badgeClass">
    <span class="w-1.5 h-1.5 rounded-full" :class="dotClass" />
    {{ label }}
  </span>
</template>

<script setup lang="ts">
const props = defineProps<{ status: string }>();

const MAP: Record<string, { label: string; badge: string; dot: string }> = {
  open:        { label: "Aberto",        badge: "badge-open",        dot: "bg-success" },
  in_progress: { label: "Em Progresso",  badge: "badge-in_progress", dot: "bg-info" },
  completed:   { label: "Concluído",     badge: "badge-completed",   dot: "bg-primary-400" },
  cancelled:   { label: "Cancelado",     badge: "badge-cancelled",   dot: "bg-danger" },
  pending:     { label: "Pendente",      badge: "badge-pending",     dot: "bg-warning" },
  accepted:    { label: "Aceite",        badge: "badge-accepted",    dot: "bg-success" },
  rejected:    { label: "Rejeitado",     badge: "badge-rejected",    dot: "bg-danger" },
  withdrawn:   { label: "Retirado",      badge: "badge-withdrawn",   dot: "bg-surface-400" },
  active:      { label: "Activo",        badge: "badge-active",      dot: "bg-success" },
  disputed:    { label: "Em Disputa",    badge: "badge-disputed",    dot: "bg-warning" },
};

const entry = computed(() => MAP[props.status] ?? { label: props.status, badge: "badge", dot: "bg-surface-400" });
const badgeClass = computed(() => entry.value.badge);
const dotClass = computed(() => entry.value.dot);
const label = computed(() => entry.value.label);
</script>
