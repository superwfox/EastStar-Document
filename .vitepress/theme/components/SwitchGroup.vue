<script setup lang="ts">
import { Fragment, provide, ref, useSlots, watchEffect, type VNode } from 'vue'
import SwitchItem from './SwitchItem.vue'

const slots = useSlots()

function collectLabels(nodes: VNode[] | undefined, out: string[] = []): string[] {
  if (!nodes) return out
  for (const node of nodes) {
    if (node.type === Fragment && Array.isArray(node.children)) {
      collectLabels(node.children as VNode[], out)
    } else if (
      node.type === SwitchItem ||
      (typeof node.type === 'object' && node.type && (node.type as { __name?: string }).__name === 'SwitchItem')
    ) {
      const label = node.props?.label
      if (typeof label === 'string' && !out.includes(label)) {
        out.push(label)
      }
    }
  }
  return out
}

const labels = ref<string[]>([])
const activeLabel = ref('')

labels.value = collectLabels(slots.default?.())
activeLabel.value = labels.value[0] ?? ''

watchEffect(() => {
  const next = collectLabels(slots.default?.())
  labels.value = next
  if (!next.includes(activeLabel.value)) {
    activeLabel.value = next[0] ?? ''
  }
})

provide('eaststar-switch-active', activeLabel)
</script>

<template>
  <div class="eaststar-switch">
    <div v-if="labels.length" class="eaststar-switch-track" role="tablist">
      <button
        v-for="label in labels"
        :key="label"
        type="button"
        role="tab"
        class="eaststar-switch-tab"
        :class="{ active: activeLabel === label }"
        :aria-selected="activeLabel === label"
        @click="activeLabel = label"
      >
        {{ label }}
      </button>
    </div>
    <slot />
  </div>
</template>

<style scoped>
.eaststar-switch {
  margin: 16px 0;
}

.eaststar-switch-track {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.eaststar-switch-tab {
  padding: 6px 14px;
  border: 1px solid transparent;
  border-radius: 7px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.4;
  cursor: pointer;
  transition: color 0.2s, background-color 0.2s, border-color 0.2s, box-shadow 0.2s;
}

.eaststar-switch-tab:hover {
  color: var(--vp-c-text-1);
}

.eaststar-switch-tab.active {
  color: var(--vp-c-text-1);
  font-weight: 600;
  background: var(--vp-c-bg);
  border-color: color-mix(in srgb, #e4bc50 45%, var(--vp-c-divider));
  box-shadow: var(--vp-shadow-1);
}
</style>
