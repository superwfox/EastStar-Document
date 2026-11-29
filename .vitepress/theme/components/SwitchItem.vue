<script setup lang="ts">
import { computed, inject, type Ref } from 'vue'

const props = defineProps<{
  label: string
}>()

const activeLabel = inject<Ref<string>>('eaststar-switch-active')
const isActive = computed(() => !activeLabel || activeLabel.value === props.label)
</script>

<template>
  <div v-show="isActive" class="eaststar-switch-panel" role="tabpanel">
    <slot />
  </div>
</template>

<style scoped>
.eaststar-switch-panel {
  margin-top: 12px;
}

.eaststar-switch-panel :deep(> :first-child) {
  margin-top: 0;
}

.eaststar-switch-panel :deep(> :last-child) {
  margin-bottom: 0;
}
</style>
