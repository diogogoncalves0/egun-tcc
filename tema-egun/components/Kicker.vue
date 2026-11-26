<script setup lang="ts">
withDefaults(defineProps<{ n?: string; label: string; red?: boolean }>(), { red: true })
</script>

<template>
  <div class="egun-kicker t-mono">
    <span v-if="n" :class="{ 'red-t': red }">{{ n }}</span>
    <span v-if="n" class="egun-kicker__bar" />
    <span>{{ label }}</span>
  </div>
</template>

<style scoped>
.egun-kicker { display: flex; align-items: center; gap: 12px; }
.egun-kicker__bar { width: 34px; height: 1px; background: currentColor; opacity: .5; }
</style>
