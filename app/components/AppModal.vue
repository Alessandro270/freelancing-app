<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isVisible" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="fixed inset-0 bg-black/60 backdrop-blur-sm" @click="close" />
        <div
          class="relative card w-full z-10 shadow-2xl"
          :class="sizeClass"
        >
          <!-- Header -->
          <div class="flex items-center justify-between px-6 py-4 border-b border-surface-700">
            <h3 class="text-lg font-semibold text-white">{{ title }}</h3>
            <button class="btn-ghost p-1.5 rounded-lg" @click="close">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <!-- Content -->
          <div class="px-6 py-5">
            <slot />
          </div>
          <!-- Footer -->
          <div v-if="$slots.footer" class="px-6 py-4 border-t border-surface-700 flex items-center justify-end gap-3">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue?: boolean;
  show?: boolean;
  title: string;
  size?: "sm" | "md" | "lg" | "xl";
}>();
const emit = defineEmits<{ 
  "update:modelValue": [v: boolean];
  "close": [];
}>();

const isVisible = computed(() => props.show ?? props.modelValue ?? false);

const close = () => {
  emit('update:modelValue', false);
  emit('close');
};

const sizeClass = computed(() => ({
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-2xl",
}[props.size ?? "md"]));
</script>

<style scoped>
.modal-enter-active, .modal-leave-active { transition: all 0.2s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; transform: scale(0.95); }
</style>
