<template>
  <div class="card p-5 flex flex-col gap-2">
    <div class="flex items-center justify-between">
      <p class="font-semibold text-white text-sm">{{ review.reviewer?.firstname }} {{ review.reviewer?.lastname }}</p>
      <StarRating :value="review.rating" />
    </div>
    <p class="text-sm text-surface-300">{{ review.comment }}</p>
    <p class="text-xs text-surface-500 mt-1">{{ formatDate(review.createdAt) }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{ review: any }>();
const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("pt-PT", { day: "2-digit", month: "short", year: "numeric" });
</script>
