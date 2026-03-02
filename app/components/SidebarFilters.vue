<template>
  <aside class="w-full lg:w-72 flex-shrink-0">
    <div class="sticky top-24 space-y-6">
      <!-- Title -->
      <div class="flex items-center justify-between">
        <h2 class="font-bold text-white text-lg">Filtros</h2>
        <button @click="resetFilters" class="text-xs text-primary-400 hover:text-primary-300 transition-colors">Limpar tudo</button>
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
              type="checkbox" 
              :value="cat.id" 
              v-model="selectedCategories"
              class="w-4 h-4 rounded border-surface-600 bg-surface-900 text-primary-600 focus:ring-primary-500 focus:ring-offset-surface-900"
            >
            <span class="text-sm text-surface-400 group-hover:text-surface-200 transition-colors">{{ cat.name }}</span>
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
              v-model="minBudget"
              placeholder="0"
              class="w-full bg-surface-900 border border-surface-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-primary-500"
            >
          </div>
          <div class="space-y-1">
            <span class="text-[10px] text-surface-500">Máximo</span>
            <input 
              type="number" 
              v-model="maxBudget"
              placeholder="∞"
              class="w-full bg-surface-900 border border-surface-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-primary-500"
            >
          </div>
        </div>
      </div>

      <!-- Skills (Workana style tags) -->
      <div class="space-y-3">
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

      <!-- Experience Level -->
      <div class="space-y-3 pb-6">
        <h3 class="text-xs font-bold text-surface-500 uppercase tracking-widest">Nível de Experiência</h3>
        <div class="space-y-2">
          <label v-for="level in ['Iniciante', 'Intermédio', 'Especialista']" :key="level" class="flex items-center gap-3 cursor-pointer group">
            <div class="relative flex items-center justify-center">
              <input type="radio" name="level" :value="level" class="peer appearance-none w-4 h-4 border border-surface-600 rounded-full checked:border-primary-500 transition-all cursor-pointer">
              <div class="absolute w-2 h-2 bg-primary-500 rounded-full opacity-0 peer-checked:opacity-100 transition-all"></div>
            </div>
            <span class="text-sm text-surface-400 group-hover:text-surface-200 transition-colors">{{ level }}</span>
          </label>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
const api = useApi();

const categories = ref<any[]>([]);

onMounted(async () => {
  try {
    const res = await api.get('/category');
    categories.value = res.data ?? res.items ?? res ?? [];
  } catch (e) {
    console.error('Falha ao carregar categorias:', e);
  }
});

const commonSkills = ['React', 'Node.js', 'UI/UX', 'SEO', 'Mobile', 'Python', 'AWS', 'Portuguese'];

const selectedCategories = ref([]);
const selectedSkills = ref<string[]>([]);
const minBudget = ref(null);
const maxBudget = ref(null);

const toggleSkill = (skill: string) => {
  const index = selectedSkills.value.indexOf(skill);
  if (index === -1) {
    selectedSkills.value.push(skill);
  } else {
    selectedSkills.value.splice(index, 1);
  }
};

const resetFilters = () => {
  selectedCategories.value = [];
  selectedSkills.value = [];
  minBudget.value = null;
  maxBudget.value = null;
};
</script>
