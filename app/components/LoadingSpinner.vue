<template>
  <div class="flex items-center justify-center py-8">
    <div class="relative">
      <div class="w-10 h-10 rounded-full border-2 border-surface-600 border-t-primary-500 animate-spin" />
    </div>
    <span v-if="text" class="ml-3 text-sm text-surface-400">{{ text }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{ text?: string }>();
</script>
