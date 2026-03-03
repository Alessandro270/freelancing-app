<template>
  <aside class="w-full lg:w-72 flex-shrink-0">
    <div class="sticky top-24 space-y-6">
      <!-- Title -->
      <div class="flex items-center justify-between">
        <h2 class="font-bold text-white text-lg">Filtros</h2>
        <button @click="resetFilters" class="text-xs text-primary-400 hover:text-primary-300 transition-colors">Limpar tudo</button>
      </div>

      <!-- Search -->
      <div class="space-y-3">
        <h3 class="text-sm font-semibold text-surface-300 uppercase tracking-wider">Pesquisar</h3>
        <input 
          type="text" 
          v-model="localFilters.search"
          placeholder="Título ou descrição..."
          class="w-full bg-surface-900 border border-surface-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
        >
      </div>

      <!-- Categories -->
      <div class="space-y-3">
        <h3 class="text-sm font-semibold text-surface-300 uppercase tracking-wider">Categorias</h3>
        <div class="space-y-2">
          <label 
            v-for="cat in categories" 
            :key="cat.id" 
            class="flex items-center gap-2 cursor-pointer group"
          >
            <input 
              type="radio" 
              :value="cat.id" 
              v-model="localFilters.categoryId"
              name="category"
              class="w-4 h-4 rounded border-surface-600 bg-surface-900 text-primary-600 focus:ring-primary-500 focus:ring-offset-surface-900"
            >
            <span class="text-sm text-surface-400 group-hover:text-surface-200 transition-colors">{{ cat.name }}</span>
          </label>
          <label class="flex items-center gap-2 cursor-pointer group">
            <input 
              type="radio" 
              value="" 
              v-model="localFilters.categoryId"
              name="category"
              class="w-4 h-4 rounded border-surface-600 bg-surface-900 text-primary-600 focus:ring-primary-500 focus:ring-offset-surface-900"
            >
            <span class="text-sm text-surface-400 group-hover:text-surface-200 transition-colors">Todas</span>
          </label>
        </div>
      </div>

      <!-- Status -->
      <div class="space-y-3">
        <h3 class="text-sm font-semibold text-surface-300 uppercase tracking-wider">Estado</h3>
        <div class="space-y-2">
          <label v-for="s in statusOptions" :key="s.value" class="flex items-center gap-2 cursor-pointer group">
            <input 
              type="radio" 
              :value="s.value" 
              v-model="localFilters.status"
              name="status"
              class="w-4 h-4 rounded border-surface-600 bg-surface-900 text-primary-600 focus:ring-primary-500 focus:ring-offset-surface-900"
            >
            <span class="text-sm text-surface-400 group-hover:text-surface-200 transition-colors">{{ s.label }}</span>
          </label>
        </div>
      </div>

      <!-- Budget Range -->
      <div class="space-y-3">
        <h3 class="text-sm font-semibold text-surface-300 uppercase tracking-wider">Orçamento (AOA)</h3>
        <div class="grid grid-cols-2 gap-2">
          <div class="space-y-1">
            <span class="text-[10px] text-surface-500">Mínimo</span>
            <input 
              type="number" 
              v-model.number="localFilters.minBudget"
              placeholder="0"
              class="w-full bg-surface-900 border border-surface-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-primary-500"
            >
          </div>
          <div class="space-y-1">
            <span class="text-[10px] text-surface-500">Máximo</span>
            <input 
              type="number" 
              v-model.number="localFilters.maxBudget"
              placeholder="∞"
              class="w-full bg-surface-900 border border-surface-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-primary-500"
            >
          </div>
        </div>
      </div>

      <!-- Skills (Workana style tags) -->
      <div class="space-y-3 pb-6">
        <h3 class="text-sm font-semibold text-surface-300 uppercase tracking-wider">Habilidades</h3>
        <div class="flex flex-wrap gap-2">
          <button 
            v-for="skill in commonSkills" 
            :key="skill"
            @click="toggleSkill(skill)"
            :class="[
              'px-2 py-1 rounded-md text-[10px] font-medium border transition-all',
              selectedSkills.includes(skill) 
                ? 'bg-primary-600/20 border-primary-500/50 text-primary-400' 
                : 'bg-surface-800 border-surface-700 text-surface-400 hover:border-surface-600'
            ]"
          >
            {{ skill }}
          </button>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue?: {
    search: string;
    categoryId: string;
    status: string;
    minBudget?: number;
    maxBudget?: number;
  };
}>();

const emit = defineEmits<{
  'update:modelValue': [value: typeof props.modelValue];
}>();

const api = useApi();
const categories = ref<any[]>([]);

const localFilters = reactive({
  search: props.modelValue?.search ?? "",
  categoryId: props.modelValue?.categoryId ?? "",
  status: props.modelValue?.status ?? "",
  minBudget: props.modelValue?.minBudget,
  maxBudget: props.modelValue?.maxBudget,
});

const statusOptions = [
  { value: "", label: "Todos" },
  { value: "open", label: "Aberto" },
  { value: "in_progress", label: "Em progresso" },
  { value: "completed", label: "Concluído" },
  { value: "cancelled", label: "Cancelado" },
];

const commonSkills = ['React', 'Node.js', 'UI/UX', 'SEO', 'Mobile', 'Python', 'AWS', 'WordPress'];
const selectedSkills = ref<string[]>([]);

const toggleSkill = (skill: string) => {
  const index = selectedSkills.value.indexOf(skill);
  if (index === -1) {
    selectedSkills.value.push(skill);
  } else {
    selectedSkills.value.splice(index, 1);
  }
};

const resetFilters = () => {
  localFilters.search = "";
  localFilters.categoryId = "";
  localFilters.status = "";
  localFilters.minBudget = undefined;
  localFilters.maxBudget = undefined;
  selectedSkills.value = [];
};

// Watch and emit changes
watch(localFilters, () => {
  emit('update:modelValue', { ...localFilters });
}, { deep: true });

// Sync incoming prop changes
watch(() => props.modelValue, (newVal) => {
  if (newVal) {
    localFilters.search = newVal.search ?? "";
    localFilters.categoryId = newVal.categoryId ?? "";
    localFilters.status = newVal.status ?? "";
    localFilters.minBudget = newVal.minBudget;
    localFilters.maxBudget = newVal.maxBudget;
  }
}, { deep: true });

onMounted(async () => {
  try {
    const res = await api.get('/category');
    categories.value = res.data ?? res.items ?? res ?? [];
  } catch (e) {
    console.error('Falha ao carregar categorias:', e);
  }
});
</script>
